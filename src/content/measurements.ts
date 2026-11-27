import type { Measurement } from "./types";

/** Titik ukur contoh; titik final dan rentang masih menunggu konfirmasi pemilik. */
export const measurements: Measurement[] = [
  {
    kunci: "lingkarDada",
    label: "Lingkar dada",
    satuan: "cm",
    min: 70,
    maks: 120,
  },
  {
    kunci: "lingkarPinggang",
    label: "Lingkar pinggang",
    satuan: "cm",
    min: 60,
    maks: 110,
  },
  {
    kunci: "lingkarPinggul",
    label: "Lingkar pinggul",
    satuan: "cm",
    min: 75,
    maks: 125,
  },
  { kunci: "lebarBahu", label: "Lebar bahu", satuan: "cm", min: 32, maks: 52 },
  {
    kunci: "panjangLengan",
    label: "Panjang lengan",
    satuan: "cm",
    min: 45,
    maks: 70,
  },
  {
    kunci: "panjangPakaian",
    label: "Panjang pakaian",
    satuan: "cm",
    min: 55,
    maks: 90,
  },
];

/** Preset S/M/L/XL juga berlabel contoh sampai pemilik mengonfirmasi angkanya. */
export const presetUkuran: Record<string, Record<string, number>> = {
  S: {
    lingkarDada: 84,
    lingkarPinggang: 68,
    lingkarPinggul: 90,
    lebarBahu: 36,
    panjangLengan: 54,
    panjangPakaian: 64,
  },
  M: {
    lingkarDada: 92,
    lingkarPinggang: 76,
    lingkarPinggul: 98,
    lebarBahu: 39,
    panjangLengan: 57,
    panjangPakaian: 68,
  },
  L: {
    lingkarDada: 100,
    lingkarPinggang: 84,
    lingkarPinggul: 106,
    lebarBahu: 42,
    panjangLengan: 60,
    panjangPakaian: 72,
  },
  XL: {
    lingkarDada: 108,
    lingkarPinggang: 92,
    lingkarPinggul: 114,
    lebarBahu: 45,
    panjangLengan: 63,
    panjangPakaian: 76,
  },
};

export const daftarUkuran = Object.keys(presetUkuran);
