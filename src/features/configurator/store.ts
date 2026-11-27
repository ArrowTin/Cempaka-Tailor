import { create } from "zustand";
import type { DesignConfig } from "../../content";
import {
  daftarUkuran,
  fabrics,
  garments,
  patterns,
  presetUkuran,
} from "../../content";
import { validasiUkuran } from "./validasi";

/** Urutan langkah konfigurator sesuai docs/03. */
export const langkahConfigurator = [
  { nomor: 1, label: "Bentuk" },
  { nomor: 2, label: "Kain" },
  { nomor: 3, label: "Motif" },
  { nomor: 4, label: "Ukuran" },
  { nomor: 5, label: "Ringkasan" },
] as const;

export type PresetDesain = Pick<
  DesignConfig,
  "garmentId" | "fabricId" | "patternId"
>;

type StateConfigurator = {
  config: DesignConfig;
  langkah: number;
  pilihBentuk: (garmentId: string) => void;
  pilihKain: (fabricId: string) => void;
  pilihMotif: (patternId: string) => void;
  pilihWarna: (warna: string) => void;
  pilihUkuranPreset: (nama: string) => void;
  ubahUkuran: (kunci: string, nilai: number) => void;
  terapkanPreset: (preset: PresetDesain) => void;
  aturUlang: () => void;
  keLangkah: (nomor: number) => void;
  berikutnya: () => void;
  sebelumnya: () => void;
};

/** Keadaan awal selalu berisi data Contoh yang valid. */
export function configAwal(): DesignConfig {
  return {
    garmentId: garments[0].id,
    fabricId: fabrics[0].id,
    patternId: patterns[0].id,
    warna: patterns[0].warnaDasar,
    ukuran: { ...presetUkuran[daftarUkuran[0]] },
  };
}

const kePresetValid = (nama: string): string =>
  nama in presetUkuran ? nama : daftarUkuran[0];

/** Store hanya hidup di memori browser; tidak ada pengiriman data. */
export const useConfigurator = create<StateConfigurator>((set) => ({
  config: configAwal(),
  langkah: 1,
  pilihBentuk: (garmentId) =>
    set((state) => ({ config: { ...state.config, garmentId } })),
  pilihKain: (fabricId) =>
    set((state) => ({ config: { ...state.config, fabricId } })),
  pilihMotif: (patternId) =>
    set((state) => ({ config: { ...state.config, patternId } })),
  pilihWarna: (warna) =>
    set((state) => ({ config: { ...state.config, warna } })),
  pilihUkuranPreset: (nama) =>
    set((state) => ({
      config: {
        ...state.config,
        ukuran: { ...presetUkuran[kePresetValid(nama)] },
      },
    })),
  ubahUkuran: (kunci, nilai) =>
    set((state) => ({
      config: {
        ...state.config,
        ukuran: {
          ...state.config.ukuran,
          [kunci]: validasiUkuran(kunci, nilai),
        },
      },
    })),
  terapkanPreset: (preset) =>
    set((state) => ({
      config: { ...state.config, ...preset },
      langkah: 5,
    })),
  aturUlang: () => set({ config: configAwal(), langkah: 1 }),
  keLangkah: (nomor) =>
    set({
      langkah: Math.max(1, Math.min(langkahConfigurator.length, nomor)),
    }),
  berikutnya: () =>
    set((state) => ({
      langkah: Math.min(langkahConfigurator.length, state.langkah + 1),
    })),
  sebelumnya: () =>
    set((state) => ({ langkah: Math.max(1, state.langkah - 1) })),
}));
