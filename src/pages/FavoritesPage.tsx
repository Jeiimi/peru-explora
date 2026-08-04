import DestinationCard from "../components/DestinationCard";
import { useFavoritesStore } from "../store/useFavoritesStore";

export default function FavoritesPage() {
  const favorites = useFavoritesStore(
    (state) => state.favorites,
  );

  return (
    <div className="page">
      <div className="container">
        <div className="page-heading">
          <h1>Mis favoritos</h1>

          <p>
            Aquí aparecen los destinos que guardaste.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <h2>No tienes favoritos</h2>

            <p>
              Ve a destinos y guarda algún lugar.
            </p>
          </div>
        ) : (
          <div className="destinations-grid">
            {favorites.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}