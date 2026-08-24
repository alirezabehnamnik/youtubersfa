import { describe, it, expect } from "vitest";
import { formatCompactNumber } from "./format";

describe("formatCompactNumber", () => {
  it("formats large numbers compactly for en", () => {
    expect(formatCompactNumber(1_250_000, "en")).toBe("1.3M");
  });

  it("formats small numbers as-is for en", () => {
    expect(formatCompactNumber(42, "en")).toBe("42");
  });

  it("accepts bigint input (Youtuber.viewCount is a BigInt column)", () => {
    expect(formatCompactNumber(BigInt(180_000_000), "en")).toBe("180M");
  });

  it("uses a Persian numeral formatter for fa without throwing", () => {
    expect(() => formatCompactNumber(1_250_000, "fa")).not.toThrow();
  });
});
