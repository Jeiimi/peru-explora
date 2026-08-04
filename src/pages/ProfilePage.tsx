import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  const favorites = useFavoritesStore(
    (state) => state.favorites,
  );

  if (!user) {
    return null;
  }

  return (
    <div className="page">
      <div className="container">
        <article className="profile-card">
          <div className="profile-card__avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-card__information">
            <p className="profile-card__label">
              Mi perfil
            </p>

            <h1>{user.name}</h1>

            <p>{user.email}</p>

            <div className="profile-card__statistics">
              <div>
                <strong>{favorites.length}</strong>
                <span>Destinos favoritos</span>
              </div>
            </div>

            <Link
              className="button"
              to="/favoritos"
            >
              Ver mis favoritos
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}