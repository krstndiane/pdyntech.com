import "server-only";

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

/** Async so a network-backed store can implement it without changing callers. */
export interface RateLimiter {
  hit(key: string): Promise<RateLimitResult>;
}

/**
 * Sliding-window limiter held in this process's memory.
 *
 * Trade-off: this is best-effort on serverless. Each Vercel instance keeps its
 * own counts and loses them when it's recycled, so a sender spread across
 * instances can get past the limit. It stops casual abuse at no cost. For a
 * hard limit, implement RateLimiter on a shared store (e.g. Upstash Redis) and
 * pick it in `contactRateLimiter` below when that store's env vars are set.
 */
export class MemoryRateLimiter implements RateLimiter {
  private readonly hits = new Map<string, number[]>();
  private lastSweep = 0;

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  async hit(key: string): Promise<RateLimitResult> {
    const now = Date.now();
    this.sweep(now);

    const recent = (this.hits.get(key) ?? []).filter((time) => time > now - this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil((recent[0] + this.windowMs - now) / 1000),
      };
    }

    recent.push(now);
    this.hits.set(key, recent);
    return { allowed: true };
  }

  /** Once per window, drop keys with no recent hits so the map can't grow forever. */
  private sweep(now: number) {
    if (now - this.lastSweep < this.windowMs) return;
    this.lastSweep = now;
    for (const [key, times] of this.hits) {
      if (times[times.length - 1] <= now - this.windowMs) this.hits.delete(key);
    }
  }
}

/** 5 requests per 10 minutes per client IP. */
export const contactRateLimiter: RateLimiter = new MemoryRateLimiter(5, 10 * 60 * 1000);

/**
 * Vercel overwrites x-forwarded-for, so its first hop is the real client there.
 * Behind another host, check that clients can't set this header themselves.
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0].trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}
