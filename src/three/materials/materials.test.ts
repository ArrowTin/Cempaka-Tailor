import { describe, expect, it, vi } from "vitest";
import { fabrics, patterns } from "../../content";
import {
  derivePatternAccentColor,
  getPatternRepeat,
  getWeaveProfile,
  normalizeHexColor,
  resolveMaterialSpec,
} from "./materialSpecs";
import {
  createGarmentMaterial,
  createPatternPixelData,
  createWeaveBumpData,
  disposeGarmentMaterial,
  PATTERN_TEXTURE_SIZE,
  WEAVE_TEXTURE_SIZE,
} from "./proceduralMaps";

describe("resolveMaterialSpec", () => {
  it("menyelesaikan setiap kombinasi kain dan motif dari src/content", () => {
    for (const fabric of fabrics) {
      for (const pattern of patterns) {
        const spec = resolveMaterialSpec({
          fabricId: fabric.id,
          patternId: pattern.id,
          warna: "#7a4a2b",
        });

        expect(spec.fabric.id).toBe(fabric.id);
        expect(spec.pattern.id).toBe(pattern.id);
        expect(spec.warna).toBe("#7a4a2b");
        expect(spec.weave.kind).toBe(fabric.tekstur);
        expect(spec.patternRepeat).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("memakai fallback aman saat id atau warna tidak valid", () => {
    const spec = resolveMaterialSpec({
      fabricId: "tidak-ada",
      patternId: "tidak-ada",
      warna: "bukan-hex",
    });

    expect(spec.fabric.id).toBe(fabrics[0].id);
    expect(spec.pattern.id).toBe(patterns[0].id);
    expect(spec.warna).toBe("#7a4a2b");
    expect(normalizeHexColor("  #1C6B5E ")).toBe("#1c6b5e");
  });

  it("membedakan profil tenun dan pengulangan motif", () => {
    const katun = getWeaveProfile(fabrics[0]);
    const linen = getWeaveProfile(fabrics[1]);
    const satin = getWeaveProfile(fabrics[2]);

    expect(linen.bumpScale).toBeGreaterThan(katun.bumpScale);
    expect(katun.bumpScale).toBeGreaterThan(satin.bumpScale);
    expect(satin.sheen).toBeGreaterThan(linen.sheen);

    expect(getPatternRepeat(patterns[2])).toBeGreaterThan(
      getPatternRepeat(patterns[1]),
    );
  });

  it("menghasilkan warna aksen kontras untuk warna gelap dan terang", () => {
    const onDark = derivePatternAccentColor("#1b1917", "#f4f1e9");
    const onLight = derivePatternAccentColor("#f4f1e9", "#e7dfd0");
    expect(onDark).not.toBe("#1b1917");
    expect(onLight).not.toBe("#f4f1e9");
  });
});

function arraysEqual(a: Uint8ClampedArray, b: Uint8ClampedArray): boolean {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}

describe("generator tekstur prosedural", () => {
  it("menghasilkan pola piksel berbeda untuk polos, garis, dan bunga", () => {
    const polos = createPatternPixelData("polos", "#7a4a2b", "#d9ccb8");
    const garis = createPatternPixelData("garis", "#7a4a2b", "#d9ccb8");
    const bunga = createPatternPixelData("bunga", "#7a4a2b", "#d9ccb8");

    expect(polos).toHaveLength(PATTERN_TEXTURE_SIZE * PATTERN_TEXTURE_SIZE * 4);
    expect(arraysEqual(polos, garis)).toBe(false);
    expect(arraysEqual(polos, bunga)).toBe(false);
    expect(arraysEqual(garis, bunga)).toBe(false);
  });

  it("menghasilkan heightmap tenun berbeda untuk setiap tekstur kain", () => {
    const katun = createWeaveBumpData("tenun-polos");
    const linen = createWeaveBumpData("tenun-kasar");
    const satin = createWeaveBumpData("halus");

    expect(katun).toHaveLength(WEAVE_TEXTURE_SIZE * WEAVE_TEXTURE_SIZE * 4);
    expect(arraysEqual(katun, linen)).toBe(false);
    expect(arraysEqual(katun, satin)).toBe(false);
  });

  it("membuat dan melepas material Three.js beserta teksturnya", () => {
    const spec = resolveMaterialSpec({
      fabricId: "satin",
      patternId: "bunga",
      warna: "#1c6b5e",
    });
    const bundle = createGarmentMaterial(spec);

    expect(bundle.material.roughness).toBe(spec.fabric.kekasaran);
    expect(bundle.material.sheen).toBe(spec.weave.sheen);
    if (!bundle.colorMap || !bundle.bumpMap) {
      throw new Error("Tekstur prosedural tidak terbentuk");
    }

    const colorDispose = vi.spyOn(bundle.colorMap, "dispose");
    const bumpDispose = vi.spyOn(bundle.bumpMap, "dispose");
    const matDispose = vi.spyOn(bundle.material, "dispose");

    disposeGarmentMaterial(bundle);

    expect(colorDispose).toHaveBeenCalledTimes(1);
    expect(bumpDispose).toHaveBeenCalledTimes(1);
    expect(matDispose).toHaveBeenCalledTimes(1);
  });
});
