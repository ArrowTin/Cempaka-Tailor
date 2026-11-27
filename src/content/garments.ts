import { presetUkuran } from "./measurements";
import type { Garment } from "./types";

/** Tiga bentuk prosedural sebagai contoh; tanpa aset 3D dari pihak ketiga. */
export const garments: Garment[] = [
  {
    id: "kemeja",
    nama: "Kemeja (Contoh)",
    jenis: "Atasan",
    model3d: "kemeja-prosedural",
    titikUkur: ["lingkarDada", "lebarBahu", "panjangLengan", "panjangPakaian"],
    preset: presetUkuran.M,
    label: "Contoh",
  },
  {
    id: "blus",
    nama: "Blus (Contoh)",
    jenis: "Atasan",
    model3d: "blus-prosedural",
    titikUkur: [
      "lingkarDada",
      "lingkarPinggang",
      "lebarBahu",
      "panjangPakaian",
    ],
    preset: presetUkuran.M,
    label: "Contoh",
  },
  {
    id: "rok",
    nama: "Rok (Contoh)",
    jenis: "Bawahan",
    model3d: "rok-prosedural",
    titikUkur: ["lingkarPinggang", "lingkarPinggul", "panjangPakaian"],
    preset: presetUkuran.M,
    label: "Contoh",
  },
];
