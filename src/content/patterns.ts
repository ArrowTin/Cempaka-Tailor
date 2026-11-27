import type { Pattern } from "./types";

/** Motif dibuat prosedural di kanvas 3D; bukan berkas gambar berlisensi. */
export const patterns: Pattern[] = [
  {
    id: "polos",
    nama: "Polos (Contoh)",
    generator: "polos",
    skala: 1,
    warnaDasar: "#f4f1e9",
    label: "Contoh",
  },
  {
    id: "garis",
    nama: "Garis (Contoh)",
    generator: "garis",
    skala: 0.5,
    warnaDasar: "#e7dfd0",
    label: "Contoh",
  },
  {
    id: "bunga",
    nama: "Bunga (Contoh)",
    generator: "bunga",
    skala: 0.35,
    warnaDasar: "#e7dfd0",
    label: "Contoh",
  },
];
