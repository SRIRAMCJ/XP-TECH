interface RateLimitBucket {
  tokens: number;
  lastRefill: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds?: number;
}

class TokenBucketRateLimiter {
  private buckets: Map<string, RateLimitBucket> = new Map();
  private maxTokens: number;
  private refillRatePerSecond: number;

  constructor(maxTokens = 60, refillIntervalSeconds = 60) {
    this.maxTokens = maxTokens;
    this.refillRatePerSecond = maxTokens / refillIntervalSeconds;

    // Periodic sweep to prevent unbounded memory growth in long-running node processes
    if (typeof setInterval !== 'undefined') {
      setInterval(() => this.cleanup(), 1000 * 60 * 10);
    }
  }

  public check(identifier: string, tierLimit?: number): RateLimitResult {
    const now = Date.now();
    const capacity = tierLimit ?? this.maxTokens;
    const bucket = this.buckets.get(identifier) || {
      tokens: capacity,
      lastRefill: now,
    };

    // Calculate elapsed time and add tokens
    const elapsedSeconds = (now - bucket.lastRefill) / 1000;
    bucket.tokens = Math.min(capacity, bucket.tokens + elapsedSeconds * (capacity / 60));
    bucket.lastRefill = now;

    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      this.buckets.set(identifier, bucket);
      return {
        success: true,
        limit: capacity,
        remaining: Math.floor(bucket.tokens),
      };
    } else {
      const neededTokens = 1 - bucket.tokens;
      const retryAfterSeconds = Math.ceil(neededTokens / (capacity / 60));
      return {
        success: false,
        limit: capacity,
        remaining: 0,
        retryAfterSeconds,
      };
    }
  }

  private cleanup() {
    const now = Date.now();
    this.buckets.forEach((bucket, key) => {
      // Remove buckets idle for more than 15 minutes
      if (now - bucket.lastRefill > 1000 * 60 * 15) {
        this.buckets.delete(key);
      }
    });
  }
}

// Global singleton for Next.js API routes
const globalForLimiter = global as unknown as { rateLimiter?: TokenBucketRateLimiter };
export const rateLimiter = globalForLimiter.rateLimiter || new TokenBucketRateLimiter(60, 60);
if (process.env.NODE_ENV !== 'production') globalForLimiter.rateLimiter = rateLimiter;

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return '127.0.0.1';
}
