import { fabrics, patterns } from "../../content";
import { useConfigurator } from "./store";

/**
 * Model sederhana yang mengikuti pilihan konfigurator.
 * Pakaian prosedural penuh disiapkan task T-006; file ini hanya pratinjau UI.
 */
export function ModelPratinjau() {
  const config = useConfigurator((state) => state.config);
  const kain = fabrics.find((item) => item.id === config.fabricId);
  const motif = patterns.find((item) => item.id === config.patternId);
  const skala = Math.min(
    1.15,
    Math.max(0.85, 0.75 + (config.ukuran.lingkarDada ?? 92) / 400),
  );

  return (
    <group rotation={[0, -0.35, 0]} scale={skala}>
      <mesh>
        <boxGeometry args={[1.1, 1.5, 0.35]} />
        <meshStandardMaterial
          color={config.warna}
          roughness={kain?.kekasaran ?? 0.8}
          metalness={(kain?.kilap ?? 0) * 0.3}
        />
      </mesh>
      <mesh position={[0, 0.42, 0.2]}>
        <boxGeometry args={[0.75, 0.06, 0.02]} />
        <meshStandardMaterial color="#7a4a2b" />
      </mesh>
      {motif?.generator === "bunga" ? (
        <mesh position={[0.22, -0.18, 0.2]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color="#b4874a" />
        </mesh>
      ) : null}
      {motif?.generator === "garis" ? (
        <mesh position={[0, -0.35, 0.2]}>
          <boxGeometry args={[0.8, 0.04, 0.02]} />
          <meshStandardMaterial color="#5c574f" />
        </mesh>
      ) : null}
    </group>
  );
}
