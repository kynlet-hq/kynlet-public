import { createHash } from "node:crypto";

type CounterResult = { count: number; ttlSec: number };

/**
 * Durable abuse controls via Upstash Redis REST when configured.
 * Falls back to process memory for local/tests only.
 * Stores hashed/opaque keys only — never contact message bodies.
 */
export type AbuseStore = {
  durable: boolean;
  incrWithTtl(key: string, ttlSec: number): Promise<CounterResult>;
  setNxWithTtl(key: string, ttlSec: number): Promise<"ok" | "exists">;
  /** Best-effort delete used to release duplicate locks after failed delivery. */
  del(key: string): Promise<void>;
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
    async del(key) {
      memoryLocks.delete(key);
      memoryCounters.delete(key);
    },
  };
}

type UpstashPipelineEntry = { result?: unknown; error?: string };

function upstashStore(url: string, token: string): AbuseStore {
  async function pipeline(commands: unknown[][]): Promise<unknown[]> {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(3_000),
    });
    if (!response.ok) {
      throw new Error("upstash_unavailable");
    }
    const payload = (await response.json()) as UpstashPipelineEntry[];
    if (!Array.isArray(payload) || payload.length !== commands.length) {
      throw new Error("upstash_bad_payload");
    }
    return payload.map((entry, index) => {
      if (entry.error) {
        throw new Error(`upstash_command_error:${index}:${entry.error}`);
      }
      if (!("result" in entry)) {
        throw new Error(`upstash_missing_result:${index}`);
      }
      return entry.result;
    });
  }

  async function command(args: unknown[]): Promise<unknown> {
    const [result] = await pipeline([args]);
    return result;
  }

  return {
    durable: true,
    async incrWithTtl(key, ttlSec) {
      // Atomic-ish: INCR + EXPIRE NX in one pipeline so a race cannot leave
      // a key without TTL (permanent block).
      const [countRaw, expireRaw] = await pipeline([
        ["INCR", key],
        ["EXPIRE", key, ttlSec, "NX"],
      ]);
      const count = typeof countRaw === "number" ? countRaw : Number(countRaw);
      if (!Number.isFinite(count)) {
        throw new Error("upstash_incr_nan");
      }
      // expireRaw is 1 when TTL was set, 0 when key already had TTL.
      void expireRaw;
      const ttlRaw = await command(["TTL", key]);
      const ttl =
        typeof ttlRaw === "number" && ttlRaw > 0 ? ttlRaw : ttlSec;
      return { count, ttlSec: ttl };
    },
    async setNxWithTtl(key, ttlSec) {
      const set = await command(["SET", key, "1", "EX", ttlSec, "NX"]);
      if (set === "OK") return "ok";
      if (set === null) return "exists";
      // Unexpected result shape — fail closed rather than treating as duplicate.
      throw new Error("upstash_setnx_unexpected");
    },
    async del(key) {
      await command(["DEL", key]);
    },
  };
}

/**
 * Durable Upstash is mandatory for Vercel production traffic.
 * CONTACT_ALLOW_MEMORY_ABUSE_STORE is ignored when VERCEL_ENV=production.
 * Vercel preview/development may use memory. Local NODE_ENV=production
 * requires durable store unless CONTACT_ALLOW_MEMORY_ABUSE_STORE=true
 * (synthetic/local only — never for public production).
 */
export function isProductionTraffic(): boolean {
  if (process.env.VERCEL_ENV === "production") return true;
  if (process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development") {
    return false;
  }
  // Non-Vercel: treat NODE_ENV=production as production unless explicit local opt-in.
  if (process.env.NODE_ENV === "production") {
    return process.env.CONTACT_ALLOW_MEMORY_ABUSE_STORE !== "true";
  }
  return false;
}

export function requireDurableAbuseStoreInProduction(): boolean {
  return isProductionTraffic();
}

/** CONTACT_FORM_DRY_RUN must never silently accept traffic on Vercel production. */
export function isContactDryRunBlockedInProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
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

/** Opaque rate-limit key from client IP (never store raw IP in Redis). */
export function hashClientKey(clientKey: string): string {
  const salt = process.env.CONTACT_ABUSE_HASH_SALT?.trim() || "kynlet-contact-abuse-v1";
  return createHash("sha256").update(`${salt}|${clientKey}`).digest("hex");
}

/** Test helper */
export function resetMemoryAbuseStoreForTests(): void {
  memoryCounters.clear();
  memoryLocks.clear();
}
