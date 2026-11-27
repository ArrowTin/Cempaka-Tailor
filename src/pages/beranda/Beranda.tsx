import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../../animations";
import { PageMeta } from "../../components/PageMeta";
import { catalog, fabrics, garments } from "../../content";
import { HeroPreview } from "../../three/scenes";
import "./beranda.css";

const langkah = [
  "Pilih bentuk desain",
  "Pilih kain dan motif",
  "Isi ukuran",
  "Lihat hasil dalam 3D",
];

export function Beranda() {
  const [bentuk, setBentuk] = useState(garments[0].id);
  const [kain, setKain] = useState(fabrics[0].id);
  const namaBentuk = garments.find((item) => item.id === bentuk)?.nama ?? "";
  const namaKain = fabrics.find((item) => item.id === kain)?.nama ?? "";

  return (
    <main className="beranda layout-container">
      <PageMeta
        title="Cempaka Tailor — Jahit Custom, Lihat dalam 3D"
        description="Demo desain pakaian custom: pilih bentuk, kain, motif, dan ukuran, lalu lihat hasilnya dalam 3D."
      />
      <section className="hero" aria-labelledby="hero-judul">
        <Reveal className="hero-konten" duration={600}>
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
        </Reveal>
        <HeroPreview />
      </section>

      <section className="section" aria-labelledby="cara-judul">
        <Reveal as="h2" id="cara-judul">
          Cara kerja
        </Reveal>
        <ol className="langkah">
          {langkah.map((teks, index) => (
            <Reveal as="li" key={teks} index={index}>
              {teks}
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="katalog-judul">
        <Reveal as="h2" id="katalog-judul">
          Sorotan katalog
        </Reveal>
        <div className="kartu-grid">
          {catalog.slice(0, 3).map((item, index) => (
            <Reveal as="article" className="kartu" key={item.id} index={index}>
              <h3>{item.nama}</h3>
              <p>{item.deskripsi}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="coba-judul">
        <Reveal as="h2" id="coba-judul">
          Coba ubah desain
        </Reveal>
        <Reveal className="mini-config">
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
        </Reveal>
      </section>

      <section className="section" aria-labelledby="lokasi-judul">
        <Reveal as="h2" id="lokasi-judul">
          Lokasi &amp; kontak
        </Reveal>
        <Reveal>
          <p>
            RFVV+JM6, Jl. Raya Sanggau Ledo, Bani Amas, Kec. Bengkayang,
            Kabupaten Bengkayang, Kalimantan Barat 79211
          </p>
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
        </Reveal>
      </section>
    </main>
  );
}
