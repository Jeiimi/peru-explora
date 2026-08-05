import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { useToastStore } from "../store/useToastStore";
import type { Destination } from "../types/destination.types";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({
  destination,
}: DestinationCardProps) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const addFavorite = useFavoritesStore(
    (state) => state.addFavorite,
  );

  const removeFavorite = useFavoritesStore(
    (state) => state.removeFavorite,
  );

  const isFavorite = useFavoritesStore(
    (state) =>
      state.isFavorite(destination.id),
  );

  const showToast = useToastStore(
    (state) => state.showToast,
  );

  function handleFavorite() {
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
    <article className="destination-card">
      <img
        className="destination-card__image"
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-card__content">
        <span className="destination-card__category">
          {destination.category}
        </span>

        <h2>{destination.name}</h2>

        <p className="destination-card__region">
          {destination.region}
        </p>

        <p>{destination.description}</p>

        <div className="destination-card__actions">
          <Link
            className="button button--secondary"
            to={`/destinos/${destination.id}`}
          >
            Ver detalle
          </Link>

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
              ? "Quitar favorito"
              : "Agregar favorito"}
          </button>
        </div>
      </div>
    </article>
  );
}