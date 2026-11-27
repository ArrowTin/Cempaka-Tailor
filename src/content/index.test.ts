import { describe, expect, it } from "vitest";
import {
  catalog,
  configFeatures,
  fabrics,
  garments,
  measurements,
  patterns,
} from "./index";

describe("data konten demo", () => {
  it("semua opsi dan katalog berlabel Contoh", () => {
    for (const item of [...garments, ...fabrics, ...patterns, ...catalog]) {
      expect(item.label).toBe("Contoh");
    }
  });

  it("id opsi unik", () => {
    for (const daftar of [garments, fabrics, patterns, catalog]) {
      const id = daftar.map((item) => item.id);
      expect(new Set(id).size).toBe(id.length);
    }
  });

  it("fitur yang menunggu izin atau data tetap mati", () => {
    expect(
      Object.values(configFeatures).every((aktif) => aktif === false),
    ).toBe(true);
  });

  it("rentang ukuran valid", () => {
    for (const ukuran of measurements) {
      expect(ukuran.satuan).toBe("cm");
      expect(ukuran.min).toBeLessThan(ukuran.maks);
    }
  });
});
