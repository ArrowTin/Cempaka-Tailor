import { Link } from "react-router-dom";

export function TidakDitemukan() {
  return (
    <main>
      <h1>Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke Beranda</Link>
    </main>
  );
}
