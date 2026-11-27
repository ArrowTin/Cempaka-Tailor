import type * as THREE from "three";
import { useGarmentMaterial } from "../materials";

type ModelProps = {
  material: THREE.Material;
};

/** Kemeja: badan pipih, lengan panjang, kerah dan placket depan. */
function Kemeja({ material }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.12, 0]} scale={[1, 1, 0.58]} material={material}>
        <capsuleGeometry args={[0.5, 0.95, 8, 24]} />
      </mesh>
      <mesh
        position={[-0.62, 0.42, 0]}
        rotation={[0, 0, 0.28]}
        scale={[1, 1, 0.7]}
        material={material}
      >
        <capsuleGeometry args={[0.16, 0.62, 6, 16]} />
      </mesh>
      <mesh
        position={[0.62, 0.42, 0]}
        rotation={[0, 0, -0.28]}
        scale={[1, 1, 0.7]}
        material={material}
      >
        <capsuleGeometry args={[0.16, 0.62, 6, 16]} />
      </mesh>
      <mesh
        position={[0, 0.92, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={material}
      >
        <torusGeometry args={[0.2, 0.055, 10, 24]} />
      </mesh>
      <mesh position={[0, 0.15, 0.29]}>
        <boxGeometry args={[0.05, 0.9, 0.02]} />
        <meshStandardMaterial color="#f4f1e9" roughness={0.5} />
      </mesh>
    </>
  );
}

/** Blus: siluet melebar ke bawah dengan lengan pendek dan garis pinggang. */
function Blus({ material }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.1, 0]} scale={[1, 1, 0.62]} material={material}>
        <cylinderGeometry args={[0.5, 0.68, 1.5, 28]} />
      </mesh>
      <mesh
        position={[-0.56, 0.52, 0]}
        rotation={[0, 0, 0.35]}
        scale={[1, 1, 0.7]}
        material={material}
      >
        <capsuleGeometry args={[0.15, 0.3, 6, 16]} />
      </mesh>
      <mesh
        position={[0.56, 0.52, 0]}
        rotation={[0, 0, -0.35]}
        scale={[1, 1, 0.7]}
        material={material}
      >
        <capsuleGeometry args={[0.15, 0.3, 6, 16]} />
      </mesh>
      <mesh position={[0, -0.05, 0]} scale={[1, 1, 0.64]}>
        <cylinderGeometry args={[0.55, 0.55, 0.08, 28]} />
        <meshStandardMaterial color="#b4874a" roughness={0.6} />
      </mesh>
    </>
  );
}

/** Rok: pinggang sempit dan badan melebar ke bawah. */
function Rok({ material }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.44, 0.46, 0.16, 28]} />
        <meshStandardMaterial color="#b4874a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]} material={material}>
        <cylinderGeometry args={[0.46, 0.82, 1.3, 32]} />
      </mesh>
    </>
  );
}

export type GarmentModelProps = {
  model3d: string;
  fabricId?: string;
  patternId?: string;
  warna?: string;
  /** Skala [lebar, tinggi, kedalaman] dari ukuran; bawaan = 1. */
  skala?: [number, number, number];
};

/** Pilih model dan material prosedural berdasarkan data konten. */
export function GarmentModel({
  model3d,
  fabricId,
  patternId,
  warna = "#7a4a2b",
  skala = [1, 1, 1],
}: GarmentModelProps) {
  const { material } = useGarmentMaterial({ fabricId, patternId, warna });

  let model = <Kemeja material={material} />;
  if (model3d === "blus-prosedural") {
    model = <Blus material={material} />;
  } else if (model3d === "rok-prosedural") {
    model = <Rok material={material} />;
  }

  return (
    <group rotation={[0, 0.35, 0]} scale={skala}>
      {model}
    </group>
  );
}

export default GarmentModel;
