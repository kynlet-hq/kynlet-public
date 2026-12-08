import { getAbuseStore, hashClientKey } from "./abuse-store";

const WINDOW_SEC = 60;
const MAX_PER_WINDOW = 5;

/** Rate limit by hashed client key (IP). Prefers durable Upstash when configured. */
export async function checkContactRateLimit(key: string): Promise<{
  allowed: boolean;
  retryAfterSec: number;
  durable: boolean;
}> {
  const store = getAbuseStore();
  const bucketKey = `contact:rl:${hashClientKey(key)}`;
  try {
    const result = await store.incrWithTtl(bucketKey, WINDOW_SEC);
    if (result.count > MAX_PER_WINDOW) {
      return {
        allowed: false,
        retryAfterSec: result.ttlSec,
        durable: store.durable,
      };
    }
    return { allowed: true, retryAfterSec: 0, durable: store.durable };
  } catch {
    // Fail closed on durable-store errors in production.
    if (process.env.NODE_ENV === "production" && store.durable) {
      return { allowed: false, retryAfterSec: 30, durable: true };
    }
    // Dev/test memory path should not throw; if it does, deny.
    return { allowed: false, retryAfterSec: 30, durable: store.durable };
  }
}

export { resetMemoryAbuseStoreForTests as resetContactRateLimitForTests } from "./abuse-store";
