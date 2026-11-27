import { describe, expect, it } from "vitest";
import { catalog, fabrics, garments, patterns } from "../../content";
import { daftarJenis, filterKatalog, presetDariKatalog } from "./preset";

describe("katalog Contoh", () => {
  it("menyediakan filter Semua dan jenis dari data", () => {
    const jenis = daftarJenis();
    expect(jenis[0]).toBe("Semua");
    expect(jenis).toContain("Atasan");
    expect(jenis).toContain("Bawahan");
  });

  it("menyaring kartu sesuai jenis", () => {
    expect(filterKatalog(catalog, "Semua")).toHaveLength(catalog.length);
    const atasan = filterKatalog(catalog, "Atasan");
    expect(atasan.length).toBeGreaterThan(0);
    for (const item of atasan) {
      expect(
        garments.find((garment) => garment.id === item.garmentId)?.jenis,
      ).toBe("Atasan");
    }
    expect(filterKatalog(catalog, "Tidak ada")).toEqual([]);
  });

  it("semua preset katalog menunjuk ke data Contoh yang valid", () => {
    for (const item of catalog) {
      const preset = presetDariKatalog(item);
      expect(preset).toEqual({
        garmentId: item.garmentId,
        fabricId: item.fabricId,
        patternId: item.patternId,
      });
      expect(garments.some((garment) => garment.id === preset?.garmentId)).toBe(
        true,
      );
      expect(fabrics.some((fabric) => fabric.id === preset?.fabricId)).toBe(
        true,
      );
      expect(patterns.some((pattern) => pattern.id === preset?.patternId)).toBe(
        true,
      );
    }
  });

  it("menolak preset dengan id tidak dikenal", () => {
    expect(
      presetDariKatalog({ ...catalog[0], garmentId: "tidak-ada" }),
    ).toBeNull();
    expect(
      presetDariKatalog({ ...catalog[0], fabricId: "tidak-ada" }),
    ).toBeNull();
    expect(
      presetDariKatalog({ ...catalog[0], patternId: "tidak-ada" }),
    ).toBeNull();
  });
});
