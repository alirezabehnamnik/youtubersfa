import { describe, it, expect } from "vitest";
import { computeVipExpiry } from "./service";

describe("computeVipExpiry", () => {
  const now = new Date("2026-01-15T00:00:00.000Z");

  it("starts from now when there is no current VIP", () => {
    const result = computeVipExpiry(null, 1, now);
    expect(result.toISOString()).toBe("2026-02-15T00:00:00.000Z");
  });

  it("starts from now when the current VIP already lapsed", () => {
    const lapsed = new Date("2026-01-01T00:00:00.000Z");
    const result = computeVipExpiry(lapsed, 1, now);
    expect(result.toISOString()).toBe("2026-02-15T00:00:00.000Z");
  });

  it("extends (not replaces) an active VIP from its existing expiry", () => {
    const active = new Date("2026-03-01T00:00:00.000Z");
    const result = computeVipExpiry(active, 1, now);
    // Renewing early adds on top of the existing expiry, not from today —
    // this is the behavior that stops a renewal from ever *shortening*
    // someone's remaining VIP time.
    expect(result.toISOString()).toBe("2026-04-01T00:00:00.000Z");
  });

  it("supports the 3-month plan", () => {
    const result = computeVipExpiry(null, 3, now);
    expect(result.toISOString()).toBe("2026-04-15T00:00:00.000Z");
  });

  it("stacks multiple renewals correctly", () => {
    const afterFirst = computeVipExpiry(null, 1, now);
    const afterSecond = computeVipExpiry(afterFirst, 1, now);
    expect(afterSecond.toISOString()).toBe("2026-03-15T00:00:00.000Z");
  });
});
