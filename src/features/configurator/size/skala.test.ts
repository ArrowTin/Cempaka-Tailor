import { describe, expect, it } from "vitest";
import { presetUkuran } from "../../../content";
import { skalaModel } from "./skala";

describe("skala model dari ukuran", () => {
  it("preset M menjadi skala netral", () => {
    expect(skalaModel(presetUkuran.M, "kemeja-prosedural")).toEqual([1, 1, 1]);
    expect(skalaModel(presetUkuran.M, "rok-prosedural")).toEqual([1, 1, 1]);
  });

  it("ukuran lebih besar membuat model lebih lebar dan lebih tinggi", () => {
    const xl = skalaModel(presetUkuran.XL, "kemeja-prosedural");
    expect(xl[0]).toBeGreaterThan(1);
    expect(xl[1]).toBeGreaterThan(1);
    const s = skalaModel(presetUkuran.S, "kemeja-prosedural");
    expect(s[0]).toBeLessThan(1);
    expect(s[1]).toBeLessThan(1);
  });

  it("rok memakai lingkar pinggul sebagai acuan lebar", () => {
    const ukuran = { ...presetUkuran.M, lingkarDada: 70, lingkarPinggul: 125 };
    const rok = skalaModel(ukuran, "rok-prosedural");
    const kemeja = skalaModel(ukuran, "kemeja-prosedural");
    expect(rok[0]).toBeGreaterThan(kemeja[0]);
  });

  it("membatasi skala ekstrem dan mengabaikan nilai tidak valid", () => {
    expect(
      skalaModel({ lingkarDada: 999, lebarBahu: 999, panjangPakaian: 999 }),
    ).toEqual([1.25, 1.25, 1.25]);
    expect(skalaModel({})).toEqual([1, 1, 1]);
    expect(
      skalaModel({ lingkarDada: Number.NaN, panjangPakaian: Number.NaN }),
    ).toEqual([1, 1, 1]);
  });
});
