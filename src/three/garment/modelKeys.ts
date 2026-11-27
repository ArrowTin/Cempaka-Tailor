/** Kunci model prosedural yang tersedia; tanpa aset 3D pihak ketiga. */
export const GARMENT_MODEL_KEYS = [
  "kemeja-prosedural",
  "blus-prosedural",
  "rok-prosedural",
] as const;

export type GarmentModelKey = (typeof GARMENT_MODEL_KEYS)[number];

export function isGarmentModelKey(value: string): value is GarmentModelKey {
  return (GARMENT_MODEL_KEYS as readonly string[]).includes(value);
}
