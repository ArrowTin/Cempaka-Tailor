import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { useReducedMotion } from "../core/useReducedMotion";
import { GarmentModel } from "../garment/GarmentModel";

/** Rotasi pelan dan apung halus; berhenti total saat reduced-motion aktif. */
function HeroGarment() {
  const group = useRef<Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state, delta) => {
    const node = group.current;
    if (!node || reducedMotion) {
      return;
    }
    const waktu = state.clock.elapsedTime;
    node.rotation.y += delta * 0.3;
    node.rotation.x = Math.sin(waktu * 0.5) * 0.02;
    node.position.y = Math.sin(waktu * 0.9) * 0.04;
  });

  return (
    <group ref={group}>
      <GarmentModel model3d="kemeja-prosedural" warna="#7a4a2b" />
    </group>
  );
}

/** Adegan hero: satu pakaian prosedural dengan cincin alas tipis. */
export default function HeroScene() {
  return (
    <>
      <HeroGarment />
      <mesh position={[0, -0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.86, 0.96, 48]} />
        <meshStandardMaterial color="#b4874a" roughness={0.55} />
      </mesh>
    </>
  );
}
