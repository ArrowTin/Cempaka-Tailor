import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Pindahkan fokus ke konten utama saat rute berubah (a11y SPA). */
export function RouteFocus() {
  const { pathname } = useLocation();
  const ruteSebelumnya = useRef(pathname);

  useEffect(() => {
    // Hanya pindahkan fokus saat rute benar-benar berubah.
    if (ruteSebelumnya.current === pathname) return;
    ruteSebelumnya.current = pathname;
    const target = document.getElementById("konten-utama");
    target?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
