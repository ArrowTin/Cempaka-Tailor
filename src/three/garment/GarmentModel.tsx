type ModelProps = {
  warna: string;
};

/** Kemeja: badan pipih, lengan panjang, kerah dan placket depan. */
function Kemeja({ warna }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.12, 0]} scale={[1, 1, 0.58]}>
        <capsuleGeometry args={[0.5, 0.95, 8, 24]} />
        <meshStandardMaterial color={warna} roughness={0.68} />
      </mesh>
      <mesh
        position={[-0.62, 0.42, 0]}
        rotation={[0, 0, 0.28]}
        scale={[1, 1, 0.7]}
      >
        <capsuleGeometry args={[0.16, 0.62, 6, 16]} />
        <meshStandardMaterial color={warna} roughness={0.68} />
      </mesh>
      <mesh
        position={[0.62, 0.42, 0]}
        rotation={[0, 0, -0.28]}
        scale={[1, 1, 0.7]}
      >
        <capsuleGeometry args={[0.16, 0.62, 6, 16]} />
        <meshStandardMaterial color={warna} roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.055, 10, 24]} />
        <meshStandardMaterial color={warna} roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.15, 0.29]}>
        <boxGeometry args={[0.05, 0.9, 0.02]} />
        <meshStandardMaterial color="#f4f1e9" roughness={0.5} />
      </mesh>
    </>
  );
}

/** Blus: siluet melebar ke bawah dengan lengan pendek dan garis pinggang. */
function Blus({ warna }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.1, 0]} scale={[1, 1, 0.62]}>
        <cylinderGeometry args={[0.5, 0.68, 1.5, 28]} />
        <meshStandardMaterial color={warna} roughness={0.7} />
      </mesh>
      <mesh
        position={[-0.56, 0.52, 0]}
        rotation={[0, 0, 0.35]}
        scale={[1, 1, 0.7]}
      >
        <capsuleGeometry args={[0.15, 0.3, 6, 16]} />
        <meshStandardMaterial color={warna} roughness={0.7} />
      </mesh>
      <mesh
        position={[0.56, 0.52, 0]}
        rotation={[0, 0, -0.35]}
        scale={[1, 1, 0.7]}
      >
        <capsuleGeometry args={[0.15, 0.3, 6, 16]} />
        <meshStandardMaterial color={warna} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.05, 0]} scale={[1, 1, 0.64]}>
        <cylinderGeometry args={[0.55, 0.55, 0.08, 28]} />
        <meshStandardMaterial color="#b4874a" roughness={0.6} />
      </mesh>
    </>
  );
}

/** Rok: pinggang sempit dan badan melebar ke bawah. */
function Rok({ warna }: ModelProps) {
  return (
    <>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.44, 0.46, 0.16, 28]} />
        <meshStandardMaterial color="#b4874a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.46, 0.82, 1.3, 32]} />
        <meshStandardMaterial color={warna} roughness={0.72} />
      </mesh>
    </>
  );
}

type GarmentModelProps = {
  model3d: string;
  warna?: string;
};

/** Pilih model prosedural berdasarkan `model3d` dari data konten. */
export function GarmentModel({
  model3d,
  warna = "#7a4a2b",
}: GarmentModelProps) {
  let model = <Kemeja warna={warna} />;
  if (model3d === "blus-prosedural") {
    model = <Blus warna={warna} />;
  } else if (model3d === "rok-prosedural") {
    model = <Rok warna={warna} />;
  }

  return <group rotation={[0, 0.35, 0]}>{model}</group>;
}
