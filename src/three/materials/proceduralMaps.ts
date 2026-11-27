import * as THREE from "three";
import type { Pattern } from "../../content";
import type { ResolvedMaterialSpec, WeaveKind } from "./materialSpecs";
import { hexToRgb } from "./materialSpecs";

export const PATTERN_TEXTURE_SIZE = 128;
export const WEAVE_TEXTURE_SIZE = 64;

export type GarmentMaterialBundle = {
  material: THREE.MeshPhysicalMaterial;
  colorMap: THREE.Texture | null;
  bumpMap: THREE.Texture | null;
};

function setPixel(
  data: Uint8ClampedArray,
  size: number,
  x: number,
  y: number,
  r: number,
  g: number,
  b: number,
): void {
  const wx = ((x % size) + size) % size;
  const wy = ((y % size) + size) % size;
  const idx = (wy * size + wx) * 4;
  data[idx] = Math.max(0, Math.min(255, Math.round(r)));
  data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
  data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
  data[idx + 3] = 255;
}

function mixChannel(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Membuat buffer RGBA prosedural untuk motif kain (`polos`, `garis`, `bunga`).
 * Dipisah dari DOM agar bisa diuji deterministik di Vitest.
 */
export function createPatternPixelData(
  generator: Pattern["generator"],
  baseHex: string,
  accentHex: string,
  size = PATTERN_TEXTURE_SIZE,
): Uint8ClampedArray {
  const data = new Uint8ClampedArray(size * size * 4);
  const [br, bg, bb] = hexToRgb(baseHex);
  const [ar, ag, ab] = hexToRgb(accentHex);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Variasi serat halus agar permukaan kain tidak tampak datar sintetis
      const grain = (((x * 13 + y * 29) % 11) - 5) * 1.4;
      let r = br + grain;
      let g = bg + grain;
      let b = bb + grain;

      if (generator === "garis") {
        const stripePhase = x % Math.max(8, Math.floor(size / 4));
        const stripeWidth = Math.max(2, Math.floor(size / 24));
        if (stripePhase < stripeWidth) {
          r = mixChannel(br, ar, 0.78);
          g = mixChannel(bg, ag, 0.78);
          b = mixChannel(bb, ab, 0.78);
        } else if (stripePhase === stripeWidth + 2) {
          // Garis benang tipis pendamping
          r = mixChannel(br, ar, 0.35);
          g = mixChannel(bg, ag, 0.35);
          b = mixChannel(bb, ab, 0.35);
        }
      }

      setPixel(data, size, x, y, r, g, b);
    }
  }

  if (generator === "bunga") {
    const centers: Array<[number, number]> = [
      [size * 0.25, size * 0.25],
      [size * 0.75, size * 0.75],
      [size * 0.75, size * 0.25],
      [size * 0.25, size * 0.75],
    ];
    const petalOffset = size * 0.085;
    const petalRadius = size * 0.055;
    const coreRadius = size * 0.036;

    for (const [cx, cy] of centers) {
      // 6 kelopak bunga simetris
      for (let k = 0; k < 6; k++) {
        const angle = (k * Math.PI) / 3;
        const px = cx + Math.cos(angle) * petalOffset;
        const py = cy + Math.sin(angle) * petalOffset;
        paintDisc(
          data,
          size,
          px,
          py,
          petalRadius,
          mixChannel(br, ar, 0.72),
          mixChannel(bg, ag, 0.72),
          mixChannel(bb, ab, 0.72),
        );
      }
      // Putik tengah
      paintDisc(
        data,
        size,
        cx,
        cy,
        coreRadius,
        mixChannel(ar, 224, 0.35),
        mixChannel(ag, 185, 0.35),
        mixChannel(ab, 108, 0.35),
      );
    }
  }

  return data;
}

function paintDisc(
  data: Uint8ClampedArray,
  size: number,
  cx: number,
  cy: number,
  radius: number,
  r: number,
  g: number,
  b: number,
): void {
  const minX = Math.floor(cx - radius);
  const maxX = Math.ceil(cx + radius);
  const minY = Math.floor(cy - radius);
  const maxY = Math.ceil(cy + radius);
  const r2 = radius * radius;

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) {
        setPixel(data, size, x, y, r, g, b);
      }
    }
  }
}

/**
 * Membuat heightmap RGBA abu-abu untuk bump tenun kain.
 */
export function createWeaveBumpData(
  kind: WeaveKind,
  size = WEAVE_TEXTURE_SIZE,
): Uint8ClampedArray {
  const data = new Uint8ClampedArray(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let height = 128;

      if (kind === "tenun-kasar") {
        const warp = Math.sin((x / 4) * Math.PI) * 28;
        const weft = Math.sin((y / 4) * Math.PI) * 28;
        const slub = ((x * 7 + y * 19) % 13 === 0 ? 22 : 0) - 8;
        height = 128 + warp * 0.65 + weft * 0.65 + slub;
      } else if (kind === "halus") {
        // Twill diagonal lembut untuk satin
        const diag = Math.sin(((x + y * 2) / 6) * Math.PI) * 10;
        height = 128 + diag;
      } else {
        // Tenun polos katun (anyaman rapat 2x2)
        const cellX = Math.floor(x / 2) % 2;
        const cellY = Math.floor(y / 2) % 2;
        const checker = cellX === cellY ? 16 : -16;
        const fiber = (x + y) % 2 === 0 ? 4 : -4;
        height = 128 + checker + fiber;
      }

      setPixel(data, size, x, y, height, height, height);
    }
  }

  return data;
}

function buildDataTexture(
  pixels: Uint8ClampedArray,
  size: number,
  repeat: number,
  isColor: boolean,
): THREE.DataTexture {
  const texture = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Membuat material PBR + tekstur prosedural tanpa aset eksternal. */
export function createGarmentMaterial(
  spec: ResolvedMaterialSpec,
): GarmentMaterialBundle {
  const colorPixels = createPatternPixelData(
    spec.pattern.generator,
    spec.warna,
    spec.warnaAksen,
  );
  const bumpPixels = createWeaveBumpData(spec.weave.kind);

  const colorMap = buildDataTexture(
    colorPixels,
    PATTERN_TEXTURE_SIZE,
    spec.patternRepeat,
    true,
  );
  const bumpMap = buildDataTexture(
    bumpPixels,
    WEAVE_TEXTURE_SIZE,
    spec.weave.repeat,
    false,
  );

  const material = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    map: colorMap,
    bumpMap,
    bumpScale: spec.weave.bumpScale,
    roughness: spec.fabric.kekasaran,
    metalness: 0.02,
    sheen: spec.weave.sheen,
    sheenRoughness: spec.weave.sheenRoughness,
    sheenColor: new THREE.Color("#f4f1e9"),
  });

  return { material, colorMap, bumpMap };
}

/** Melepaskan resource GPU material dan tekstur saat unmount/ganti pilihan. */
export function disposeGarmentMaterial(bundle: GarmentMaterialBundle): void {
  bundle.colorMap?.dispose();
  bundle.bumpMap?.dispose();
  bundle.material.dispose();
}
