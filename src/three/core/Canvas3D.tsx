import { Canvas } from "@react-three/fiber";
import type { ReactNode } from "react";

type Canvas3DProps = {
  active: boolean;
  dpr: number;
  deskripsi: string;
  debug: boolean;
  frameloop?: "always" | "demand";
  children: ReactNode;
};

/**
 * Potongan lazy: three.js baru diunduh saat kanvas dipakai.
 * `frameloop` "never" menghentikan render saat di luar layar/tab tersembunyi.
 */
export default function Canvas3D({
  active,
  dpr,
  deskripsi,
  debug,
  frameloop = "demand",
  children,
}: Canvas3DProps) {
  return (
    <div className="preview-canvas" role="img" aria-label={deskripsi}>
      <Canvas
        dpr={dpr}
        frameloop={active ? frameloop : "never"}
        camera={{ position: [0, 0.2, 4], fov: 38 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        {children}
      </Canvas>
      {debug ? (
        <span className="preview-debug" aria-hidden="true">
          3D · DPR {dpr.toFixed(2)} · {active ? "render" : "jeda"}
        </span>
      ) : null}
    </div>
  );
}
