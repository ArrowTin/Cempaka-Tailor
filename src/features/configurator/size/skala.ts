import { presetUkuran } from "../../../content";

/** Skala [lebar, tinggi, kedalaman] untuk model prosedural. */
export type SkalaModel = [number, number, number];

const BATAS_BAWAH = 0.8;
const BATAS_ATAS = 1.25;

function rasio(nilai: number | undefined, dasar: number): number {
  if (nilai === undefined || !Number.isFinite(nilai) || dasar <= 0) return 1;
  return Math.min(BATAS_ATAS, Math.max(BATAS_BAWAH, nilai / dasar));
}

/**
 * Skala demo relatif terhadap preset M. Lebar mengikuti lingkar dan bahu,
 * tinggi mengikuti panjang pakaian; nilai dibatasi agar model tetap wajar.
 */
export function skalaModel(
  ukuran: Record<string, number>,
  model3d?: string,
): SkalaModel {
  const dasar = presetUkuran.M;
  const kunciLebar =
    model3d === "rok-prosedural" ? "lingkarPinggul" : "lingkarDada";
  const lebar = rasio(ukuran[kunciLebar], dasar[kunciLebar]);
  const bahu = rasio(ukuran.lebarBahu, dasar.lebarBahu);
  const tinggi = rasio(ukuran.panjangPakaian, dasar.panjangPakaian);
  const lebarRata = Math.round(((lebar + bahu) / 2) * 1000) / 1000;

  return [lebarRata, Math.round(tinggi * 1000) / 1000, lebarRata];
}
