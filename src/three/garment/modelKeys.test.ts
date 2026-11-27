import { describe, expect, it } from "vitest";
import { garments } from "../../content";
import { GARMENT_MODEL_KEYS, isGarmentModelKey } from "./modelKeys";

describe("kunci model bentuk 3D", () => {
  it("tiga bentuk memakai model prosedural yang dikenal", () => {
    expect(garments).toHaveLength(3);
    for (const garment of garments) {
      expect(isGarmentModelKey(garment.model3d)).toBe(true);
    }
  });

  it("setiap bentuk memakai model berbeda", () => {
    const keys = garments.map((item) => item.model3d);
    expect(new Set(keys).size).toBe(GARMENT_MODEL_KEYS.length);
  });

  it("menolak kunci tak dikenal", () => {
    expect(isGarmentModelKey("tidak-ada")).toBe(false);
  });
});
