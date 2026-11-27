import type { CatalogItem } from "./types";

/** Preset katalog memuat desain ke konfigurator; seluruhnya berlabel "Contoh". */
export const catalog: CatalogItem[] = [
  {
    id: "kemeja-katun-polos",
    nama: "Kemeja Katun Polos (Contoh)",
    garmentId: "kemeja",
    fabricId: "katun",
    patternId: "polos",
    deskripsi: "Contoh atasan harian dengan kain matte.",
    label: "Contoh",
  },
  {
    id: "blus-linen-garis",
    nama: "Blus Linen Garis (Contoh)",
    garmentId: "blus",
    fabricId: "linen",
    patternId: "garis",
    deskripsi: "Contoh atasan bertekstur dengan motif garis.",
    label: "Contoh",
  },
  {
    id: "rok-satin-bunga",
    nama: "Rok Satin Bunga (Contoh)",
    garmentId: "rok",
    fabricId: "satin",
    patternId: "bunga",
    deskripsi: "Contoh bawahan mengkilap dengan motif bunga.",
    label: "Contoh",
  },
];
