type PosterFallbackProps = {
  deskripsi: string;
  alasan?: string;
};

/** Gambar statis pengganti kanvas 3D; tetap berguna tanpa WebGL/gerak. */
export function PosterFallback({ deskripsi, alasan }: PosterFallbackProps) {
  return (
    <figure className="preview-poster">
      <svg viewBox="0 0 200 240" role="img" aria-label={deskripsi}>
        <path
          d="M72 38 58 52 38 74l18 20 10-9v105a8 8 0 0 0 8 8h48a8 8 0 0 0 8-8V85l10 9 18-20-20-22-14-14-16 10-16-10Z"
          fill="var(--color-primary)"
          opacity="0.9"
        />
        <path d="M84 38h32l-16 18-16-18Z" fill="var(--color-accent)" />
        <path
          d="M84 92h32"
          stroke="var(--color-bg)"
          strokeWidth="3"
          opacity="0.7"
        />
      </svg>
      {alasan ? <figcaption>{alasan}</figcaption> : null}
    </figure>
  );
}
