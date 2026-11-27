import type { Fabric } from "./types";

/** Material contoh: nilai kilap/kekasaran dipakai material prosedural, bukan harga. */
export const fabrics: Fabric[] = [
  {
    id: "katun",
    nama: "Katun (Contoh)",
    tekstur: "tenun-polos",
    kilap: 0.12,
    kekasaran: 0.82,
    catatan: "Contoh kain matte dengan tenun halus.",
    label: "Contoh",
  },
  {
    id: "linen",
    nama: "Linen (Contoh)",
    tekstur: "tenun-kasar",
    kilap: 0.08,
    kekasaran: 0.95,
    catatan: "Contoh kain bertekstur dan sedikit berkerut.",
    label: "Contoh",
  },
  {
    id: "satin",
    nama: "Satin (Contoh)",
    tekstur: "halus",
    kilap: 0.62,
    kekasaran: 0.28,
    catatan: "Contoh kain mengkilap dengan jatuh lembut.",
    label: "Contoh",
  },
];
