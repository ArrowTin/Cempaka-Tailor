import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { RouteFocus } from "../components/RouteFocus";
import { Beranda } from "../pages/beranda/Beranda";
import { Desain } from "../pages/desain/Desain";
import { Katalog } from "../pages/katalog/Katalog";
import { TidakDitemukan } from "../pages/TidakDitemukan";

export function App() {
  return (
    <BrowserRouter>
      <RouteFocus />
      <a className="skip-link" href="#konten-utama">
        Lewati ke konten
      </a>
      <Header />
      <div id="konten-utama" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/katalog" element={<Katalog />} />
          <Route path="/desain" element={<Desain />} />
          <Route path="*" element={<TidakDitemukan />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
