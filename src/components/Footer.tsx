import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__content">

        <div className="footer__brand">
          <h2>🇵🇪 Explora Nuestro Perú</h2>

          <p>
            Descubre los mejores destinos turísticos del Perú,
            consulta el clima en tiempo real y guarda tus lugares
            favoritos.
          </p>
        </div>

        <div className="footer__links">
          <h3>Navegación</h3>

          <Link to="/">Inicio</Link>

          <Link to="/destinos">Destinos</Link>

          <Link to="/favoritos">Favoritos</Link>

          <Link to="/perfil">Perfil</Link>
        </div>

        <div className="footer__tech">
          <h3>Tecnologías</h3>

          <span>⚛ React</span>

          <span>📘 TypeScript</span>

          <span>🌍 Leaflet</span>

          <span>⚡ Vite</span>

          <span>🧩 Zustand</span>
        </div>

        <div className="footer__contact">
          <h3>Proyecto</h3>

          <a
            href="https://github.com/Jeiimi/peru-explora"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://peru-explora.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Sitio Web
          </a>

          <span>
            Proyecto Frontend
          </span>
        </div>

      </div>

      <div className="footer__bottom">

        © {currentYear} Explora Nuestro Perú

      </div>

    </footer>
  );
}