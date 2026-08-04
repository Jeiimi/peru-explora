import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { useThemeStore } from "../store/useThemeStore";

export default function Navbar() {
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const logout = useAuthStore((state) => state.logout);

  const favorites = useFavoritesStore(
    (state) => state.favorites,
  );

  const theme = useThemeStore((state) => state.theme);

  const toggleTheme = useThemeStore(
    (state) => state.toggleTheme,
  );

  function getLinkClass({
    isActive,
  }: {
    isActive: boolean;
  }) {
    return isActive
      ? "navbar__link navbar__link--active"
      : "navbar__link";
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="container navbar__content">
        <NavLink className="navbar__logo" to="/">
          🇵🇪 Perú Explora
        </NavLink>

        <nav className="navbar__links">
          <NavLink to="/" className={getLinkClass}>
            Inicio
          </NavLink>

          <NavLink
            to="/destinos"
            className={getLinkClass}
          >
            Destinos
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink
                to="/favoritos"
                className={getLinkClass}
              >
                Favoritos ({favorites.length})
              </NavLink>

              <NavLink
                to="/perfil"
                className={getLinkClass}
              >
                Perfil
              </NavLink>
            </>
          )}

          <button
            className="navbar__theme"
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            title="Cambiar tema"
          >
            {theme === "light"
              ? "🌙 Oscuro"
              : "☀️ Claro"}
          </button>

          {!isAuthenticated ? (
            <NavLink
              to="/login"
              className={getLinkClass}
            >
              Login
            </NavLink>
          ) : (
            <button
              className="navbar__logout"
              type="button"
              onClick={handleLogout}
            >
              Salir
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}