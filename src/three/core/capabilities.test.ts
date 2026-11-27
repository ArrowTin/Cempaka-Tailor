import { describe, expect, it } from "vitest";
import {
  clampDpr,
  detectWebGL,
  MAX_DPR,
  shouldUseFallback,
} from "./capabilities";

describe("clampDpr", () => {
  it("membatasi ke rentang 1..MAX_DPR", () => {
    expect(clampDpr(1)).toBe(1);
    expect(clampDpr(1.5)).toBe(1.5);
    expect(clampDpr(3)).toBe(MAX_DPR);
  });

  it("nilai tidak valid menjadi 1", () => {
    expect(clampDpr(0)).toBe(1);
    expect(clampDpr(-2)).toBe(1);
    expect(clampDpr(Number.NaN)).toBe(1);
    expect(clampDpr(undefined)).toBe(1);
  });
});

describe("shouldUseFallback", () => {
  it("fallback saat WebGL mati atau reduced motion aktif", () => {
    expect(shouldUseFallback(false, false)).toBe(true);
    expect(shouldUseFallback(true, true)).toBe(true);
    expect(shouldUseFallback(true, false)).toBe(false);
  });
});

describe("detectWebGL", () => {
  it("true bila konteks tersedia", () => {
    expect(detectWebGL(() => ({ getContext: () => ({}) }))).toBe(true);
  });

  it("false bila konteks null", () => {
    expect(detectWebGL(() => ({ getContext: () => null }))).toBe(false);
  });

  it("false bila pembuatan kanvas gagal", () => {
    expect(
      detectWebGL(() => {
        throw new Error("kanvas tidak tersedia");
      }),
    ).toBe(false);
  });
});
