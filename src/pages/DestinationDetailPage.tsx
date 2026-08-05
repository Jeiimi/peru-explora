import { Link, useParams } from "react-router-dom";
import { destinations } from "../data/destinations";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { useToastStore } from "../store/useToastStore";
import WeatherCard from "../components/WeatherCard";
import DestinationMap from "../components/DestinationMap";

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

  const isFavorite = useFavoritesStore((state) =>
    destination ? state.isFavorite(destination.id) : false,
  );

  const showToast = useToastStore(
    (state) => state.showToast,
  );

  if (!destination) {
    return (
      <div className="page">
        <div className="container empty-state">
          <h1>Destino no encontrado</h1>

          <p>
            El destino que buscas no existe o fue eliminado.
          </p>

          <Link className="button" to="/destinos">
            Volver a destinos
          </Link>
        </div>
      </div>
    );
  }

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
    <div className="page">
      <div className="container">
        <Link className="back-link" to="/destinos">
          ← Volver a destinos
        </Link>

        <article className="destination-detail">
          <img
            className="destination-detail__image"
            src={destination.image}
            alt={destination.name}
          />

          <div className="destination-detail__content">
            <span className="destination-card__category">
              {destination.category}
            </span>

            <h1>{destination.name}</h1>

            <p className="destination-detail__region">
              {destination.region}
            </p>

            <p>{destination.description}</p>

            <h2>Ubicación</h2>

            {destination.latitude !== undefined &&
            destination.longitude !== undefined ? (
              <ul className="destination-detail__list">
                <li>Latitud: {destination.latitude}</li>
                <li>Longitud: {destination.longitude}</li>
              </ul>
            ) : (
              <p>
                Las coordenadas de este destino serán agregadas
                próximamente.
              </p>
            )}

            <button
              className={
                isFavorite
                  ? "button button--danger"
                  : "button"
              }
              type="button"
              onClick={handleFavorite}
            >
              {isFavorite
                ? "Quitar de favoritos"
                : "Guardar como favorito"}
            </button>

            {destination.latitude !== undefined &&
            destination.longitude !== undefined ? (
              <>
                <WeatherCard
                  latitude={destination.latitude}
                  longitude={destination.longitude}
                />

                <DestinationMap
                  name={destination.name}
                  latitude={destination.latitude}
                  longitude={destination.longitude}
                />
              </>
            ) : (
              <section className="empty-state destination-location-pending">
                <h2>Clima y mapa próximamente</h2>

                <p>
                  Estamos completando las coordenadas de este destino.
                </p>
              </section>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}