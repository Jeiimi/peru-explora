import { Link } from "react-router-dom";
import CountryCard from "../components/CountryCard";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero__content">
          <p className="hero__label">
            Descubre nuevos lugares
          </p>

          <h1>Explora los mejores destinos del Perú</h1>

          <p className="hero__description">
            Conoce lugares históricos, culturales y
            naturales. Guarda tus favoritos y consulta el
            clima de cada destino.
          </p>

          <Link className="button" to="/destinos">
            Explorar destinos
          </Link>
        </div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <div className="section-heading">
            <p>Características</p>
            <h2>Todo lo necesario para explorar</h2>
          </div>

          <div className="benefits-grid">
            <article className="benefit-card">
              <span className="benefit-card__icon">📍</span>
              <h3>Destinos turísticos</h3>
              <p>
                Descubre diferentes lugares y conoce sus
                características principales.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">☀️</span>
              <h3>Clima actual</h3>
              <p>
                Consulta la temperatura, humedad y velocidad
                del viento en cada destino.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-card__icon">❤️</span>
              <h3>Lista de favoritos</h3>
              <p>
                Inicia sesión y guarda los destinos que
                deseas visitar posteriormente.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CountryCard />
    </main>
  );
}