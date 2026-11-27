export type LabelContoh = "Contoh";

/** Bentuk desain pakaian; model3d adalah kunci model prosedural, bukan aset berlisensi. */
export interface Garment {
  id: string;
  nama: string;
  jenis: string;
  model3d: string;
  titikUkur: string[];
  preset: Record<string, number>;
  label: LabelContoh;
}

export interface Fabric {
  id: string;
  nama: string;
  tekstur: string;
  kilap: number;
  kekasaran: number;
  catatan: string;
  label: LabelContoh;
}

export interface Pattern {
  id: string;
  nama: string;
  generator: "polos" | "garis" | "bunga";
  skala: number;
  warnaDasar: string;
  label: LabelContoh;
}

export interface Measurement {
  kunci: string;
  label: string;
  satuan: "cm";
  min: number;
  maks: number;
}

export interface DesignConfig {
  garmentId: string;
  fabricId: string;
  patternId: string;
  warna: string;
  ukuran: Record<string, number>;
}

export interface CatalogItem {
  id: string;
  nama: string;
  garmentId: string;
  fabricId: string;
  patternId: string;
  deskripsi: string;
  label: LabelContoh;
}

export interface FeatureFlags {
  whatsappCta: boolean;
  googleRating: boolean;
  realPhotos: boolean;
  orderSubmit: boolean;
  debugPerf: boolean;
}
