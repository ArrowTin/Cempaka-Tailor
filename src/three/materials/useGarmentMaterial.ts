import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import type { MaterialParams } from "./materialSpecs";
import { resolveMaterialSpec } from "./materialSpecs";
import {
  createGarmentMaterial,
  disposeGarmentMaterial,
} from "./proceduralMaps";

/**
 * Hook material kain + motif prosedural untuk komponen R3F.
 * Mengelola dispose tekstur/material dan memicu render `frameloop="demand"`.
 */
export function useGarmentMaterial(params: MaterialParams) {
  const invalidate = useThree((state) => state.invalidate);
  const spec = useMemo(
    () =>
      resolveMaterialSpec({
        fabricId: params.fabricId,
        patternId: params.patternId,
        warna: params.warna,
      }),
    [params.fabricId, params.patternId, params.warna],
  );

  const bundle = useMemo(() => createGarmentMaterial(spec), [spec]);

  useEffect(() => {
    invalidate();
    return () => {
      disposeGarmentMaterial(bundle);
    };
  }, [bundle, invalidate]);

  return {
    material: bundle.material,
    spec,
  };
}
