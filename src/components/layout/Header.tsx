import { Link, useLocation } from "react-router-dom";

const tautan = [
  { ke: "/", label: "Beranda" },
  { ke: "/katalog", label: "Katalog" },
  { ke: "/desain", label: "Mulai Desain" },
];

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="site-header layout-container">
      <Link className="site-brand" to="/">
        Cempaka Tailor
      </Link>
      <nav className="site-nav" aria-label="Navigasi utama">
        {tautan.map(({ ke, label }) => (
          <Link
            key={ke}
            to={ke}
            aria-current={pathname === ke ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
