// Process-local sliding-window rate limiter. Sufficient for a
// single-instance deployment; if this app ever scales to multiple
// instances, swap the Map for a shared store (Redis) behind this same
// interface.
const buckets = new Map<string, number[]>();

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
) {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter(
    (t) => now - t < windowMs,
  );

  if (timestamps.length >= limit) {
    buckets.set(key, timestamps);
    return { success: false as const, retryAfterMs: windowMs - (now - timestamps[0]!) };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return { success: true as const, retryAfterMs: 0 };
}
