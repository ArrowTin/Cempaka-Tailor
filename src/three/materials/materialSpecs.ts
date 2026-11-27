import type { Fabric, Pattern } from "../../content";
import { fabrics, patterns } from "../../content";

export type WeaveKind = "tenun-polos" | "tenun-kasar" | "halus";

export type MaterialParams = {
  fabricId?: string;
  patternId?: string;
  warna?: string;
};

export type WeaveProfile = {
  kind: WeaveKind;
  bumpScale: number;
  sheen: number;
  sheenRoughness: number;
  repeat: number;
};

export type ResolvedMaterialSpec = {
  fabric: Fabric;
  pattern: Pattern;
  warna: string;
  warnaAksen: string;
  weave: WeaveProfile;
  patternRepeat: number;
};

const DEFAULT_WARNA = "#7a4a2b";
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

/** Normalisasi warna hex 6-digit agar aman untuk kanvas dan Three.js. */
export function normalizeHexColor(value?: string): string {
  if (!value) {
    return DEFAULT_WARNA;
  }
  const trimmed = value.trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed.toLowerCase() : DEFAULT_WARNA;
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = normalizeHexColor(hex).slice(1);
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

function clampChannel(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clampChannel(n).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Menghasilkan warna aksen motif agar garis/bunga selalu terbaca di atas
 * warna kain utama, baik warna gelap maupun terang.
 */
export function derivePatternAccentColor(
  baseHex: string,
  patternBaseHex: string,
): string {
  const [r, g, b] = hexToRgb(baseHex);
  const [pr, pg, pb] = hexToRgb(patternBaseHex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  if (luminance < 0.35) {
    // Kain gelap: campur menuju warna dasar motif yang lebih terang
    return rgbToHex(
      r * 0.35 + pr * 0.65,
      g * 0.35 + pg * 0.65,
      b * 0.35 + pb * 0.65,
    );
  }

  // Kain sedang/terang: gelapkan aksen secara hangat agar tetap bertekstur
  return rgbToHex(r * 0.62, g * 0.6, b * 0.56);
}

/** Pemetaan sifat tenun kain ke parameter fisik PBR. */
export function getWeaveProfile(fabric: Fabric): WeaveProfile {
  if (fabric.tekstur === "tenun-kasar") {
    return {
      kind: "tenun-kasar",
      bumpScale: 0.036,
      sheen: fabric.kilap * 0.25,
      sheenRoughness: 0.92,
      repeat: 5,
    };
  }
  if (fabric.tekstur === "halus") {
    return {
      kind: "halus",
      bumpScale: 0.006,
      sheen: Math.min(1, fabric.kilap * 1.15),
      sheenRoughness: 0.3,
      repeat: 6,
    };
  }
  return {
    kind: "tenun-polos",
    bumpScale: 0.018,
    sheen: fabric.kilap * 0.45,
    sheenRoughness: 0.78,
    repeat: 6,
  };
}

/** Menghitung jumlah pengulangan motif pada UV pakaian dari `pattern.skala`. */
export function getPatternRepeat(pattern: Pattern): number {
  if (pattern.generator === "polos") {
    return 3;
  }
  const safeScale = pattern.skala > 0 ? pattern.skala : 1;
  return Math.max(1, Math.min(8, Math.round(1.5 / safeScale)));
}

/** Menyelesaikan konfigurasi kain, motif, dan warna dengan fallback aman. */
export function resolveMaterialSpec({
  fabricId,
  patternId,
  warna,
}: MaterialParams = {}): ResolvedMaterialSpec {
  const fabric = fabrics.find((item) => item.id === fabricId) ?? fabrics[0];
  const pattern = patterns.find((item) => item.id === patternId) ?? patterns[0];
  const normalizedWarna = normalizeHexColor(warna);

  return {
    fabric,
    pattern,
    warna: normalizedWarna,
    warnaAksen: derivePatternAccentColor(normalizedWarna, pattern.warnaDasar),
    weave: getWeaveProfile(fabric),
    patternRepeat: getPatternRepeat(pattern),
  };
}
