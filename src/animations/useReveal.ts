import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "../three/core/useReducedMotion";

/**
 * Tandai elemen setelah masuk viewport, sekali saja.
 * Saat `prefers-reduced-motion` aktif, konten langsung tampil tanpa animasi.
 */
export function useReveal<T extends HTMLElement>() {
  const reducedMotion = useReducedMotion();
  const [element, setElement] = useState<T | null>(null);
  const [revealed, setRevealed] = useState(false);
  const ref = useCallback((node: T | null) => {
    setElement(node);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    if (!element) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, reducedMotion]);

  return { ref, revealed };
}
