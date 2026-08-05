import { Link } from "react-router-dom";
import CountryCard from "../components/CountryCard";
import { destinations } from "../data/destinations";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero__content">
          <p className="hero__label">
            Descubre nuevos lugares
          </p>

          <h1>
            Explora los mejores destinos del Perú
          </h1>

          <p className="hero__description">
            Conoce lugares históricos, culturales y naturales.
            Guarda tus favoritos, consulta el clima actual y
            descubre la ubicación de cada destino.
          </p>

          <div className="hero__actions">
            <Link
              className="button hero__button"
              to="/destinos"
            >
              Explorar destinos
            </Link>

            <a
              className="button button--outline"
              href="#caracteristicas"
            >
              Ver características
            </a>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <article className="stat-card">
            <strong>{destinations.length}</strong>
            <span>Destinos turísticos</span>
          </article>

          <article className="stat-card">
            <strong>2</strong>
            <span>APIs integradas</span>
          </article>

          <article className="stat-card">
            <strong>100%</strong>
            <span>Diseño responsive</span>
          </article>

          <article className="stat-card">
            <strong>24/7</strong>
            <span>Información disponible</span>
          </article>
        </div>
      </section>

      <section
        id="caracteristicas"
        className="benefits-section"
      >
        <div className="container">
          <div className="section-heading">
            <p>Características</p>

            <h2>
              Todo lo necesario para explorar
            </h2>

            <span>
              Perú Explora reúne información, clima,
              mapas y favoritos en una sola aplicación.
            </span>
          </div>

          <div className="benefits-grid">
            <article className="benefit-card">
              <span className="benefit-card__icon">
                📍
              </span>

              <h3>Destinos turísticos</h3>

              <p>
                Explora diferentes lugares del Perú y
                conoce su región, categoría y ubicación.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">
                ☀️
              </span>

              <h3>Clima actual</h3>

              <p>
                Consulta la temperatura, humedad,
                sensación térmica y velocidad del viento.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">
                ❤️
              </span>

              <h3>Lista de favoritos</h3>

              <p>
                Inicia sesión y guarda los destinos que
                deseas visitar posteriormente.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">
                🗺️
              </span>

              <h3>Mapa interactivo</h3>

              <p>
                Visualiza la ubicación exacta de cada
                destino mediante un mapa interactivo.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">
                🔍
              </span>

              <h3>Búsqueda y filtros</h3>

              <p>
                Encuentra destinos por nombre, región o
                categoría de manera rápida.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">
                🌙
              </span>

              <h3>Tema claro y oscuro</h3>

              <p>
                Cambia la apariencia de la aplicación y
                guarda tu preferencia en el navegador.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CountryCard />
    </main>
  );
}