import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function TidakDitemukan() {
  return (
    <main className="layout-container">
      <PageMeta
        title="Halaman Tidak Ditemukan — Cempaka Tailor"
        description="Halaman yang Anda cari tidak ditemukan di demo Cempaka Tailor."
      />
      <h1>Halaman tidak ditemukan</h1>
      <p>Halaman yang Anda cari tidak tersedia.</p>
      <Link to="/">Kembali ke Beranda</Link>
    </main>
  );
}
