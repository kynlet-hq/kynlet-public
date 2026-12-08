import { createHash } from "node:crypto";

type CounterResult = { count: number; ttlSec: number };

/**
 * Durable abuse controls via Upstash Redis REST when configured.
 * Falls back to process memory for local/tests only.
 */
export type AbuseStore = {
  durable: boolean;
  incrWithTtl(key: string, ttlSec: number): Promise<CounterResult>;
  setNxWithTtl(key: string, ttlSec: number): Promise<"ok" | "exists">;
};

const memoryCounters = new Map<string, { count: number; resetAt: number }>();
const memoryLocks = new Map<string, number>();

function memoryStore(): AbuseStore {
  return {
    durable: false,
    async incrWithTtl(key, ttlSec) {
      const now = Date.now();
      const existing = memoryCounters.get(key);
      if (!existing || existing.resetAt <= now) {
        const resetAt = now + ttlSec * 1000;
        memoryCounters.set(key, { count: 1, resetAt });
        return { count: 1, ttlSec };
      }
      existing.count += 1;
      return {
        count: existing.count,
        ttlSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    },
    async setNxWithTtl(key, ttlSec) {
      const now = Date.now();
      const exp = memoryLocks.get(key);
      if (exp && exp > now) return "exists";
      memoryLocks.set(key, now + ttlSec * 1000);
      return "ok";
    },
  };
}

function upstashStore(url: string, token: string): AbuseStore {
  async function command(args: unknown[]): Promise<unknown> {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([args]),
      signal: AbortSignal.timeout(3_000),
    });
    if (!response.ok) {
      throw new Error("upstash_unavailable");
    }
    const payload = (await response.json()) as Array<{ result?: unknown }>;
    return payload[0]?.result;
  }

  return {
    durable: true,
    async incrWithTtl(key, ttlSec) {
      // INCR then EXPIRE only on first hit via pipeline semantics:
      // use SET key 1 EX ttl NX; if fails, INCR.
      const set = await command(["SET", key, "1", "EX", ttlSec, "NX"]);
      if (set === "OK") {
        return { count: 1, ttlSec };
      }
      const countRaw = await command(["INCR", key]);
      const ttlRaw = await command(["TTL", key]);
      const count = typeof countRaw === "number" ? countRaw : Number(countRaw);
      const ttl =
        typeof ttlRaw === "number" && ttlRaw > 0 ? ttlRaw : ttlSec;
      return { count, ttlSec: ttl };
    },
    async setNxWithTtl(key, ttlSec) {
      const set = await command(["SET", key, "1", "EX", ttlSec, "NX"]);
      return set === "OK" ? "ok" : "exists";
    },
  };
}

/**
 * Production / Vercel production always require durable Upstash.
 * CONTACT_ALLOW_MEMORY_ABUSE_STORE is ignored in production (local/synthetic only).
 */
export function isProductionTraffic(): boolean {
  return (
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production"
  );
}

export function requireDurableAbuseStoreInProduction(): boolean {
  // Explicit CONTACT_ALLOW_MEMORY_ABUSE_STORE cannot disable this for production.
  return isProductionTraffic();
}

export function getAbuseStore(): AbuseStore {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) {
    return upstashStore(url, token);
  }
  // Memory store is for local/test/preview only; route fails closed in production.
  return memoryStore();
}

export function fingerprintDuplicate(parts: string[]): string {
  return createHash("sha256").update(parts.join("|")).digest("hex");
}

/** Test helper */
export function resetMemoryAbuseStoreForTests(): void {
  memoryCounters.clear();
  memoryLocks.clear();
}
