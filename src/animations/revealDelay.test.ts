import { describe, expect, it } from "vitest";
import { revealDelay } from "./revealDelay";

describe("revealDelay", () => {
  it("memberi jeda bertahap 60ms per item", () => {
    expect(revealDelay(0)).toBe(0);
    expect(revealDelay(1)).toBe(60);
    expect(revealDelay(3)).toBe(180);
  });

  it("membatasi jeda maksimum 240ms", () => {
    expect(revealDelay(4)).toBe(240);
    expect(revealDelay(10)).toBe(240);
  });

  it("aman untuk nilai tidak valid", () => {
    expect(revealDelay(-1)).toBe(0);
    expect(revealDelay(Number.NaN)).toBe(0);
  });
});
