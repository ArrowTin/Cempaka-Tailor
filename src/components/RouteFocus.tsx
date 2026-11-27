import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Pindahkan fokus ke konten utama saat rute berubah (a11y SPA). */
export function RouteFocus() {
  const { pathname } = useLocation();
  const awal = useRef(true);

  useEffect(() => {
    // Dependensi rute: fokus dipindahkan setelah navigasi.
    if (pathname.length >= 0 && awal.current) {
      awal.current = false;
      return;
    }
    const target = document.getElementById("konten-utama");
    target?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
