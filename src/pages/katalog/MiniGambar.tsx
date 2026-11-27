import type { CatalogItem } from "../../content";
import { patterns } from "../../content";

/** Ilustrasi SVG prosedural untuk kartu — bukan aset gambar berlisensi. */
export function MiniGambar({ item }: { item: CatalogItem }) {
  const motif = patterns.find((pattern) => pattern.id === item.patternId);
  const warna = motif?.warnaDasar ?? "#8c5a3c";

  return (
    <svg
      className="katalog-mini"
      viewBox="0 0 120 140"
      role="img"
      aria-label={`Ilustrasi ${item.nama}`}
    >
      <rect width="120" height="140" rx="16" fill="var(--color-surface)" />
      {item.garmentId === "rok" ? (
        <path d="M45 24 H75 L82 44 L100 122 H20 L38 44 Z" fill={warna} />
      ) : (
        <path
          d="M38 30 L52 22 H68 L82 30 L98 48 L84 62 L76 52 V120 H44 V52 L36 62 L22 48 Z"
          fill={warna}
        />
      )}
      {motif?.generator === "garis" ? (
        <g stroke="rgb(255 255 255 / 55%)" strokeWidth="3">
          <line x1="46" y1="72" x2="74" y2="72" />
          <line x1="46" y1="88" x2="74" y2="88" />
          <line x1="46" y1="104" x2="74" y2="104" />
        </g>
      ) : null}
      {motif?.generator === "bunga" ? (
        <g fill="rgb(255 255 255 / 70%)">
          <circle cx="60" cy="78" r="6" />
          <circle cx="51" cy="98" r="5" />
          <circle cx="70" cy="105" r="5" />
        </g>
      ) : null}
    </svg>
  );
}
