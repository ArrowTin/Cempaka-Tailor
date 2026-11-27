import { beforeEach, describe, expect, it } from "vitest";
import { fabrics, garments, patterns, presetUkuran } from "../../content";
import { configAwal, useConfigurator } from "./store";

describe("store konfigurator", () => {
  beforeEach(() => {
    useConfigurator.getState().aturUlang();
  });

  it("mulai dari pilihan Contoh yang valid", () => {
    const { config } = useConfigurator.getState();
    expect(config).toEqual(configAwal());
    expect(garments.some((item) => item.id === config.garmentId)).toBe(true);
    expect(fabrics.some((item) => item.id === config.fabricId)).toBe(true);
    expect(patterns.some((item) => item.id === config.patternId)).toBe(true);
  });

  it("mengganti pilihan dan mengembalikan keadaan awal", () => {
    const store = useConfigurator.getState();
    store.pilihBentuk(garments[2].id);
    store.pilihKain(fabrics[2].id);
    store.pilihMotif(patterns[2].id);
    store.pilihWarna("#123456");
    expect(useConfigurator.getState().config.garmentId).toBe(garments[2].id);
    expect(useConfigurator.getState().config.warna).toBe("#123456");

    store.aturUlang();
    expect(useConfigurator.getState().config).toEqual(configAwal());
    expect(useConfigurator.getState().langkah).toBe(1);
  });

  it("menerapkan preset ukuran dan menolak nama tidak dikenal", () => {
    const store = useConfigurator.getState();
    store.pilihUkuranPreset("L");
    expect(useConfigurator.getState().config.ukuran).toEqual(presetUkuran.L);
    store.pilihUkuranPreset("tidak-ada");
    expect(useConfigurator.getState().config.ukuran).toEqual(
      presetUkuran[Object.keys(presetUkuran)[0]],
    );
  });

  it("navigasi langkah dibatasi 1–5", () => {
    const store = useConfigurator.getState();
    store.keLangkah(99);
    expect(useConfigurator.getState().langkah).toBe(5);
    store.sebelumnya();
    expect(useConfigurator.getState().langkah).toBe(4);
    store.berikutnya();
    expect(useConfigurator.getState().langkah).toBe(5);
  });

  it("preset katalog memuat desain dan membuka ringkasan", () => {
    useConfigurator.getState().terapkanPreset({
      garmentId: garments[1].id,
      fabricId: fabrics[1].id,
      patternId: patterns[1].id,
    });
    const state = useConfigurator.getState();
    expect(state.config.garmentId).toBe(garments[1].id);
    expect(state.langkah).toBe(5);
  });

  it("membatasi ukuran yang diubah ke rentang contoh", () => {
    const store = useConfigurator.getState();
    store.ubahUkuran("lingkarDada", 999);
    expect(useConfigurator.getState().config.ukuran.lingkarDada).toBe(120);
    store.ubahUkuran("lingkarDada", 10);
    expect(useConfigurator.getState().config.ukuran.lingkarDada).toBe(70);
  });
});
