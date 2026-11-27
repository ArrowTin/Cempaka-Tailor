import type { ReactNode } from "react";
import { lazy, Suspense, useEffect, useState } from "react";
import { configFeatures } from "../../content/config.features";
import {
  clampDpr,
  detectWebGL,
  isLowPowerDevice,
  shouldUseFallback,
} from "./capabilities";
import { PosterFallback } from "./PosterFallback";
import { useInViewport } from "./useInViewport";
import { usePageVisible } from "./usePageVisible";
import { useReducedMotion } from "./useReducedMotion";
import "./preview3d.css";

const Canvas3D = lazy(() => import("./Canvas3D"));

type Preview3DProps = {
  children: ReactNode;
  deskripsi: string;
  fallbackAlasan?: string;
  className?: string;
  /** "always" untuk adegan beranimasi; default "demand" agar hemat daya. */
  frameloop?: "always" | "demand";
  /** Poster khusus per halaman; default memakai PosterFallback. */
  poster?: ReactNode;
};

/**
 * Gerbang kanvas 3D: lazy-load, fallback poster, dan jeda render.
 * Kanvas baru diunduh setelah masuk viewport dan perangkat mendukung.
 */
export function Preview3D({
  children,
  deskripsi,
  fallbackAlasan,
  className,
  frameloop,
  poster,
}: Preview3DProps) {
  const reducedMotion = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [lowPower, setLowPower] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [ref, inView] = useInViewport<HTMLDivElement>();
  const pageVisible = usePageVisible();

  useEffect(() => {
    setWebgl(detectWebGL());
    setLowPower(isLowPowerDevice());
  }, []);

  useEffect(() => {
    if (inView) {
      setHasEnteredView(true);
    }
  }, [inView]);

  const pending = webgl === null;
  const capabilityFallback =
    webgl !== null && (shouldUseFallback(webgl, reducedMotion) || lowPower);
  const showCanvas = !pending && !capabilityFallback && hasEnteredView;
  const active = showCanvas && inView && pageVisible;
  const dpr = clampDpr(
    typeof window === "undefined" ? 1 : window.devicePixelRatio,
  );
  const classes = ["preview-3d", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes}>
      {showCanvas ? (
        <Suspense
          fallback={
            poster ?? (
              <PosterFallback
                deskripsi={deskripsi}
                alasan="Memuat pratinjau 3D…"
              />
            )
          }
        >
          <Canvas3D
            active={active}
            dpr={dpr}
            deskripsi={deskripsi}
            debug={configFeatures.debugPerf}
            frameloop={frameloop}
          >
            {children}
          </Canvas3D>
        </Suspense>
      ) : (
        (poster ?? (
          <PosterFallback
            deskripsi={deskripsi}
            alasan={capabilityFallback ? fallbackAlasan : undefined}
          />
        ))
      )}
    </div>
  );
}
