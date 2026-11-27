import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageMeta } from "../../components/PageMeta";
import type { CatalogItem } from "../../content";
import { catalog, garments, patterns } from "../../content";
import { useConfigurator } from "../../features/configurator";
import { MiniGambar } from "./MiniGambar";
import { daftarJenis, filterKatalog, presetDariKatalog } from "./preset";
import "./katalog.css";

/** Katalog contoh: kartu memuat preset ke store lalu membuka konfigurator. */
export function Katalog() {
  const navigate = useNavigate();
  const [jenis, setJenis] = useState(() => daftarJenis()[0]);
  const terapkanPreset = useConfigurator((state) => state.terapkanPreset);
  const aturUlang = useConfigurator((state) => state.aturUlang);
  const hasil = filterKatalog(catalog, jenis);

  function pakaiDesain(item: CatalogItem) {
    const preset = presetDariKatalog(item);
    if (!preset) return;
    terapkanPreset(preset);
    navigate("/desain");
  }

  function rancangSendiri() {
    aturUlang();
    navigate("/desain");
  }

  return (
    <main className="layout-container katalog">
      <PageMeta
        title="Katalog Desain — Cempaka Tailor"
        description="Lihat contoh katalog desain pakaian Cempaka Tailor dan pakai sebagai titik awal konfigurator."
      />
      <header className="katalog-header">
        <h1>Katalog Desain</h1>
        <p>
          Contoh: pilih desain lalu pakai sebagai titik awal. Semua pilihan
          hanya tersimpan di browser ini.
        </p>
      </header>

      <fieldset className="katalog-filter">
        <legend>Filter jenis (Contoh)</legend>
        <div className="filter-chips">
          {daftarJenis().map((nama) => (
            <button
              className="filter-chip"
              type="button"
              key={nama}
              aria-pressed={jenis === nama}
              onClick={() => setJenis(nama)}
            >
              {nama}
            </button>
          ))}
        </div>
        <p className="demo-note" aria-live="polite">
          Menampilkan {hasil.length} desain Contoh.
        </p>
      </fieldset>

      <ul className="katalog-grid">
        {hasil.map((item) => {
          const bentuk = garments.find(
            (garment) => garment.id === item.garmentId,
          );
          const motif = patterns.find(
            (pattern) => pattern.id === item.patternId,
          );
          return (
            <li className="katalog-kartu" key={item.id}>
              <MiniGambar item={item} />
              <div className="katalog-kartu-isi">
                <p className="katalog-label">{item.label}</p>
                <h2>{item.nama}</h2>
                <p className="katalog-jenis">
                  {bentuk?.jenis ?? "Jenis Contoh"}
                </p>
                <p className="katalog-deskripsi">{item.deskripsi}</p>
                <p className="demo-note">Motif: {motif?.nama ?? "Contoh"}</p>
                <button
                  className="cta cta-primary"
                  type="button"
                  disabled={!presetDariKatalog(item)}
                  onClick={() => pakaiDesain(item)}
                >
                  Pakai desain ini
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <section className="katalog-ajakan">
        <h2>Rancang sendiri</h2>
        <p className="demo-note">
          Mulai dari bentuk, kain, motif, lalu ukuran.
        </p>
        <button
          className="cta cta-secondary"
          type="button"
          onClick={rancangSendiri}
        >
          Buka konfigurator
        </button>
      </section>
    </main>
  );
}
