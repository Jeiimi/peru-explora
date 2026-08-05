import { Link, useParams } from "react-router-dom";
import DestinationMap from "../components/DestinationMap";
import WeatherCard from "../components/WeatherCard";
import { destinations } from "../data/destinations";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { useToastStore } from "../store/useToastStore";

export default function DestinationDetailPage() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id),
  );

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const addFavorite = useFavoritesStore(
    (state) => state.addFavorite,
  );

  const removeFavorite = useFavoritesStore(
    (state) => state.removeFavorite,
  );

  const showToast = useToastStore(
    (state) => state.showToast,
  );

  const isFavorite = useFavoritesStore((state) =>
    destination
      ? state.isFavorite(destination.id)
      : false,
  );

  if (!destination) {
    return (
      <main className="page">
        <div className="container empty-state">
          <span className="empty-state__icon">🧭</span>

          <h1>Destino no encontrado</h1>

          <p>
            El destino que buscas no existe o fue eliminado.
          </p>

          <Link className="button" to="/destinos">
            Volver a destinos
          </Link>
        </div>
      </main>
    );
  }

  const hasCoordinates =
    destination.latitude !== undefined &&
    destination.longitude !== undefined;

  function handleFavorite() {
    if (!destination) {
      return;
    }

    if (!isAuthenticated) {
      showToast(
        "Primero debes iniciar sesión.",
        "warning",
      );

      return;
    }

    if (isFavorite) {
      removeFavorite(destination.id);

      showToast(
        "Destino eliminado de favoritos.",
        "info",
      );

      return;
    }

    addFavorite(destination);

    showToast(
      "Destino agregado a favoritos.",
      "success",
    );
  }

  return (
    <main className="destination-page">
      <div className="container">
        <nav
          className="destination-breadcrumb"
          aria-label="Navegación secundaria"
        >
          <Link to="/">Inicio</Link>
          <span>/</span>
          <Link to="/destinos">Destinos</Link>
          <span>/</span>
          <strong>{destination.name}</strong>
        </nav>

        <section className="destination-hero-card">
          <div className="destination-hero-card__media">
            <img
              src={destination.image}
              alt={destination.name}
            />

            <div className="destination-hero-card__overlay" />

            <span className="destination-hero-card__category">
              {destination.category}
            </span>

            <div className="destination-hero-card__image-title">
              <p>{destination.region}</p>
              <h2>{destination.name}</h2>
            </div>
          </div>

          <div className="destination-hero-card__content">
            <p className="destination-hero-card__eyebrow">
              Descubre el Perú
            </p>

            <h1>{destination.name}</h1>

            <div className="destination-hero-card__region">
              <span aria-hidden="true">📍</span>
              <span>{destination.region}, Perú</span>
            </div>

            <p className="destination-hero-card__description">
              {destination.description}
            </p>

            <div className="destination-info-grid">
              <article className="destination-info-item">
                <span className="destination-info-item__icon">
                  🏷️
                </span>

                <div>
                  <span>Categoría</span>
                  <strong>{destination.category}</strong>
                </div>
              </article>

              <article className="destination-info-item">
                <span className="destination-info-item__icon">
                  🗺️
                </span>

                <div>
                  <span>Región</span>
                  <strong>{destination.region}</strong>
                </div>
              </article>

              <article className="destination-info-item">
                <span className="destination-info-item__icon">
                  📌
                </span>

                <div>
                  <span>Ubicación</span>

                  <strong>
                    {hasCoordinates
                      ? "Disponible"
                      : "Pendiente"}
                  </strong>
                </div>
              </article>
            </div>

            {hasCoordinates && (
              <div className="destination-coordinates">
                <div>
                  <span>Latitud</span>
                  <strong>{destination.latitude}</strong>
                </div>

                <div>
                  <span>Longitud</span>
                  <strong>{destination.longitude}</strong>
                </div>
              </div>
            )}

            <div className="destination-hero-card__actions">
              <button
                className={
                  isFavorite
                    ? "button button--danger destination-favorite-button"
                    : "button destination-favorite-button"
                }
                type="button"
                onClick={handleFavorite}
              >
                <span aria-hidden="true">
                  {isFavorite ? "♥" : "♡"}
                </span>

                {isFavorite
                  ? "Quitar de favoritos"
                  : "Guardar como favorito"}
              </button>

              <Link
                className="button button--secondary"
                to="/destinos"
              >
                Ver más destinos
              </Link>
            </div>
          </div>
        </section>

        {hasCoordinates ? (
          <section className="destination-extras">
            <WeatherCard
              latitude={destination.latitude!}
              longitude={destination.longitude!}
            />

            <DestinationMap
              name={destination.name}
              latitude={destination.latitude!}
              longitude={destination.longitude!}
            />
          </section>
        ) : (
          <section className="empty-state destination-location-pending">
            <span className="empty-state__icon">🗺️</span>

            <h2>Clima y mapa próximamente</h2>

            <p>
              Estamos completando las coordenadas de este
              destino.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}