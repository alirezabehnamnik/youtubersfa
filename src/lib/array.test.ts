import { describe, it, expect } from "vitest";
import { chunk } from "./array";

describe("chunk", () => {
  it("splits an array into fixed-size groups", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns one chunk when size >= length", () => {
    expect(chunk([1, 2], 10)).toEqual([[1, 2]]);
  });

  it("returns an empty array for empty input", () => {
    expect(chunk([], 5)).toEqual([]);
  });

  it("handles the exact YouTube channels.list batch size of 50", () => {
    const items = Array.from({ length: 123 }, (_, i) => i);
    const chunks = chunk(items, 50);
    expect(chunks).toHaveLength(3);
    expect(chunks[0]).toHaveLength(50);
    expect(chunks[1]).toHaveLength(50);
    expect(chunks[2]).toHaveLength(23);
  });

  it("throws for a non-positive size", () => {
    expect(() => chunk([1, 2], 0)).toThrow();
  });
});
