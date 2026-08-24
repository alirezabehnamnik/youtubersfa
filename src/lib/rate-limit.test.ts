import { describe, it, expect } from "vitest";
import { rateLimit } from "./rate-limit";

describe("rateLimit", () => {
  it("allows requests up to the limit", () => {
    const key = `test-${Math.random()}`;
    for (let i = 0; i < 3; i++) {
      expect(rateLimit(key, { limit: 3, windowMs: 60_000 }).success).toBe(true);
    }
  });

  it("blocks the request once the limit is exceeded", () => {
    const key = `test-${Math.random()}`;
    for (let i = 0; i < 3; i++) {
      rateLimit(key, { limit: 3, windowMs: 60_000 });
    }
    const result = rateLimit(key, { limit: 3, windowMs: 60_000 });
    expect(result.success).toBe(false);
    expect(result.retryAfterMs).toBeGreaterThan(0);
  });

  it("tracks separate keys independently", () => {
    const keyA = `test-a-${Math.random()}`;
    const keyB = `test-b-${Math.random()}`;
    rateLimit(keyA, { limit: 1, windowMs: 60_000 });
    expect(rateLimit(keyA, { limit: 1, windowMs: 60_000 }).success).toBe(false);
    expect(rateLimit(keyB, { limit: 1, windowMs: 60_000 }).success).toBe(true);
  });

  it("allows requests again once the window has passed", () => {
    const key = `test-${Math.random()}`;
    expect(rateLimit(key, { limit: 1, windowMs: 10 }).success).toBe(true);
    expect(rateLimit(key, { limit: 1, windowMs: 10 }).success).toBe(false);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        expect(rateLimit(key, { limit: 1, windowMs: 10 }).success).toBe(true);
        resolve();
      }, 20);
    });
  });
});
