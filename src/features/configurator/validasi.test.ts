import { describe, expect, it } from "vitest";
import { measurements } from "../../content";
import { batasUkuran, validasiUkuran } from "./validasi";

describe("validasi ukuran", () => {
  it("membatasi nilai di bawah dan di atas rentang", () => {
    const ukuran = measurements[0];
    expect(validasiUkuran(ukuran.kunci, ukuran.min - 10)).toBe(ukuran.min);
    expect(validasiUkuran(ukuran.kunci, ukuran.maks + 10)).toBe(ukuran.maks);
    expect(validasiUkuran(ukuran.kunci, 90)).toBe(90);
  });

  it("mengembalikan nilai apa adanya untuk kunci tidak dikenal atau bukan angka", () => {
    expect(validasiUkuran("tidak-ada", 42)).toBe(42);
    expect(validasiUkuran("lingkarDada", Number.NaN)).toBe(Number.NaN);
    expect(batasUkuran("tidak-ada")).toBeUndefined();
  });
});
