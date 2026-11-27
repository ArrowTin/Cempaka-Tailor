import { measurements } from "../../content";

/** Cari batas titik ukur contoh; kunci tidak dikenal dikembalikan apa adanya. */
export function batasUkuran(kunci: string) {
  return measurements.find((item) => item.kunci === kunci);
}

/** Batasi angka ke rentang contoh agar masukan tetap wajar. */
export function validasiUkuran(kunci: string, nilai: number): number {
  const ukuran = batasUkuran(kunci);
  if (!ukuran || !Number.isFinite(nilai)) return nilai;
  return Math.min(ukuran.maks, Math.max(ukuran.min, nilai));
}
