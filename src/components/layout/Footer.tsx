const alamat =
  "RFVV+JM6, Jl. Raya Sanggau Ledo, Bani Amas, Kec. Bengkayang, Kabupaten Bengkayang, Kalimantan Barat 79211";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="layout-container">
        <p>{alamat}</p>
        <p>
          <a
            href="https://maps.app.goo.gl/CmnPiFFrYwHeggFMA"
            rel="noreferrer"
            target="_blank"
          >
            Lihat lokasi di peta
            <span className="sr-only"> (buka tab baru)</span>
          </a>
        </p>
        <p>© 2026 Cempaka Tailor — versi demo</p>
      </div>
    </footer>
  );
}
