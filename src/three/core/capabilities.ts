export const MAX_DPR = 1.75;

type CanvasLike = {
  getContext: (contextId: string) => unknown;
};

export type WebGLFactory = () => CanvasLike | null;

/** Batasi device pixel ratio agar kanvas tetap ringan (docs/04, docs/06). */
export function clampDpr(value: number | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return 1;
  }
  return Math.min(value, MAX_DPR);
}

/** Fallback wajib bila WebGL tidak tersedia atau pengguna meminta gerak dikurangi. */
export function shouldUseFallback(
  webgl: boolean,
  reducedMotion: boolean,
): boolean {
  return !webgl || reducedMotion;
}

/** Deteksi WebGL tanpa menyimpan kanvas permanen. */
export function detectWebGL(factory?: WebGLFactory): boolean {
  if (!factory && typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = factory
      ? factory()
      : (document.createElement("canvas") as CanvasLike);
    if (!canvas) {
      return false;
    }
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Hormati preferensi sistem untuk gerak yang dikurangi. */
export function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Perangkat lemah atau hemat data memakai poster statis (panduan skill). */
export function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  const cores = navigator.hardwareConcurrency ?? 4;
  return cores <= 2 || connection?.saveData === true;
}
