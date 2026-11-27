import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Beranda } from "../pages/beranda/Beranda";
import { Desain } from "../pages/desain/Desain";
import { Katalog } from "../pages/katalog/Katalog";
import { TidakDitemukan } from "../pages/TidakDitemukan";

export function App() {
  return (
    <BrowserRouter>
      <nav aria-label="Navigasi utama">
        <Link to="/">Beranda</Link>
        <Link to="/katalog">Katalog</Link>
        <Link to="/desain">Mulai Desain</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/katalog" element={<Katalog />} />
        <Route path="/desain" element={<Desain />} />
        <Route path="*" element={<TidakDitemukan />} />
      </Routes>
    </BrowserRouter>
  );
}
