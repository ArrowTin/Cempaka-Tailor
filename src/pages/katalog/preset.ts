import type { CatalogItem } from "../../content";
import { fabrics, garments, patterns } from "../../content";
import type { PresetDesain } from "../../features/configurator";

/** Daftar filter: "Semua" diikuti jenis unik dari data Contoh. */
export function daftarJenis(): string[] {
  return ["Semua", ...new Set(garments.map((item) => item.jenis))];
}

/** Saring katalog berdasarkan jenis pakaian dari data bentuk. */
export function filterKatalog(
  items: CatalogItem[],
  jenis: string,
): CatalogItem[] {
  if (jenis === "Semua") return items;
  return items.filter((item) => {
    const garment = garments.find((ganti) => ganti.id === item.garmentId);
    return garment?.jenis === jenis;
  });
}

/** Pastikan preset benar-benar menunjuk ke data Contoh yang tersedia. */
export function presetDariKatalog(item: CatalogItem): PresetDesain | null {
  const valid =
    garments.some((garment) => garment.id === item.garmentId) &&
    fabrics.some((fabric) => fabric.id === item.fabricId) &&
    patterns.some((pattern) => pattern.id === item.patternId);

  if (!valid) return null;
  return {
    garmentId: item.garmentId,
    fabricId: item.fabricId,
    patternId: item.patternId,
  };
}
