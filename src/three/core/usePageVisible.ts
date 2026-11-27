import { useEffect, useState } from "react";

function readVisible(): boolean {
  return (
    typeof document === "undefined" || document.visibilityState !== "hidden"
  );
}

/** Berhenti merender saat tab disembunyikan, lanjut lagi saat terlihat. */
export function usePageVisible(): boolean {
  const [visible, setVisible] = useState(readVisible);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    const onChange = () => setVisible(readVisible());
    document.addEventListener("visibilitychange", onChange);
    onChange();
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return visible;
}
