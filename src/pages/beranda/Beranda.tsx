import { useState } from "react";
import { Link } from "react-router-dom";
import { catalog, fabrics, garments } from "../../content";
import "./beranda.css";

const langkah = [
  "Pilih bentuk desain",
  "Pilih kain dan motif",
  "Isi ukuran",
  "Lihat hasil dalam 3D",
];

function PosterPakaian() {
  return (
    <div className="poster">
      <svg viewBox="0 0 200 240" role="img" aria-labelledby="poster-judul">
        <title id="poster-judul">
          Contoh pratinjau pakaian sebelum kanvas 3D tersedia
        </title>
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
      <span className="poster-label">
        Pratinjau statis — kanvas 3D menyusul
      </span>
    </div>
  );
}

export function Beranda() {
  const [bentuk, setBentuk] = useState(garments[0].id);
  const [kain, setKain] = useState(fabrics[0].id);
  const namaBentuk = garments.find((item) => item.id === bentuk)?.nama ?? "";
  const namaKain = fabrics.find((item) => item.id === kain)?.nama ?? "";

  return (
    <main className="beranda layout-container">
      <section className="hero" aria-labelledby="hero-judul">
        <div>
          <h1 id="hero-judul">
            Rancang pakaianmu sendiri, lihat hasilnya dalam 3D sebelum dijahit.
          </h1>
          <p>
            Mulai dari bentuk, pilih kain dan motif, lalu lihat pratinjau
            desainmu. Ini versi demo untuk Cempaka Tailor.
          </p>
          <div className="cta-row">
            <Link className="cta cta-primary" to="/desain">
              Mulai Desain
            </Link>
            <Link className="cta cta-secondary" to="/katalog">
              Lihat Katalog
            </Link>
          </div>
          <p className="demo-note">Ini versi demo. Belum menerima pesanan.</p>
        </div>
        <PosterPakaian />
      </section>

      <section className="section" aria-labelledby="cara-judul">
        <h2 id="cara-judul">Cara kerja</h2>
        <ol className="langkah">
          {langkah.map((teks) => (
            <li key={teks}>{teks}</li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="katalog-judul">
        <h2 id="katalog-judul">Sorotan katalog</h2>
        <div className="kartu-grid">
          {catalog.slice(0, 3).map((item) => (
            <article className="kartu" key={item.id}>
              <h3>{item.nama}</h3>
              <p>{item.deskripsi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="coba-judul">
        <h2 id="coba-judul">Coba ubah desain</h2>
        <div className="mini-config">
          <label>
            Bentuk
            <select
              value={bentuk}
              onChange={(event) => setBentuk(event.target.value)}
            >
              {garments.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama}
                </option>
              ))}
            </select>
          </label>
          <label>
            Kain
            <select
              value={kain}
              onChange={(event) => setKain(event.target.value)}
            >
              {fabrics.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama}
                </option>
              ))}
            </select>
          </label>
          <p className="mini-hasil" aria-live="polite">
            Contoh pilihanmu: {namaBentuk} dengan {namaKain}.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="lokasi-judul">
        <h2 id="lokasi-judul">Lokasi &amp; kontak</h2>
        <p>
          RFVV+JM6, Jl. Raya Sanggau Ledo, Bani Amas, Kec. Bengkayang, Kabupaten
          Bengkayang, Kalimantan Barat 79211
        </p>
        <p>
          <a
            href="https://maps.app.goo.gl/CmnPiFFrYwHeggFMA"
            rel="noreferrer"
            target="_blank"
          >
            Lihat lokasi di peta
          </a>
        </p>
      </section>
    </main>
  );
}
