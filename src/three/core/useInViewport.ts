import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Pantau apakah elemen terlihat. `rootMargin` positif memuat kanvas lebih awal
 * agar tidak ada jeda saat digulir. Tanpa IntersectionObserver, anggap terlihat.
 */
export function useInViewport<T extends Element>(
  rootMargin = "200px",
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
