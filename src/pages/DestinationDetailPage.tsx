import { Link, useParams } from "react-router-dom";
import { destinations } from "../data/destinations";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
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
    if (!destination) return;

    if (!isAuthenticated) {
      alert("Primero debes iniciar sesión.");
      return;
    }

    if (isFavorite) {
      removeFavorite(destination.id);
      return;
    }

    addFavorite(destination);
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

            <ul className="destination-detail__list">
              <li>Latitud: {destination.latitude}</li>
              <li>Longitud: {destination.longitude}</li>
            </ul>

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

            <WeatherCard
              latitude={destination.latitude}
              longitude={destination.longitude}
            />
            <DestinationMap
              name={destination.name}
              latitude={destination.latitude}
              longitude={destination.longitude}
            />
          </div>
        </article>
      </div>
    </div>
  );
}