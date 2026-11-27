export type {
  MaterialParams,
  ResolvedMaterialSpec,
  WeaveKind,
  WeaveProfile,
} from "./materialSpecs";
export {
  derivePatternAccentColor,
  getPatternRepeat,
  getWeaveProfile,
  normalizeHexColor,
  resolveMaterialSpec,
} from "./materialSpecs";
export type { GarmentMaterialBundle } from "./proceduralMaps";
export {
  createGarmentMaterial,
  createPatternPixelData,
  createWeaveBumpData,
  disposeGarmentMaterial,
  PATTERN_TEXTURE_SIZE,
  WEAVE_TEXTURE_SIZE,
} from "./proceduralMaps";
export { useGarmentMaterial } from "./useGarmentMaterial";
