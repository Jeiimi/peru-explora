import { useState } from "react";
import {
  NavLink,
  useNavigate,
} from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { useThemeStore } from "../store/useThemeStore";

export default function Navbar() {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const logout = useAuthStore(
    (state) => state.logout,
  );

  const favorites = useFavoritesStore(
    (state) => state.favorites,
  );

  const theme = useThemeStore(
    (state) => state.theme,
  );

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
    setIsMenuOpen(false);
    navigate("/");
  }

  function toggleMenu() {
    setIsMenuOpen((currentValue) => !currentValue);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar__content">
        <NavLink
          className="navbar__logo"
          to="/"
          onClick={closeMenu}
        >
          🇵🇪 Perú Explora
        </NavLink>

        <button
          className="navbar__menu-button"
          type="button"
          onClick={toggleMenu}
          aria-label={
            isMenuOpen
              ? "Cerrar menú"
              : "Abrir menú"
          }
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        <nav
          className={
            isMenuOpen
              ? "navbar__links navbar__links--open"
              : "navbar__links"
          }
        >
          <NavLink
            to="/"
            className={getLinkClass}
            onClick={closeMenu}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/destinos"
            className={getLinkClass}
            onClick={closeMenu}
          >
            Destinos
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink
                to="/favoritos"
                className={getLinkClass}
                onClick={closeMenu}
              >
                Favoritos ({favorites.length})
              </NavLink>

              <NavLink
                to="/perfil"
                className={getLinkClass}
                onClick={closeMenu}
              >
                Perfil
              </NavLink>
            </>
          )}

          <button
            className="navbar__theme"
            type="button"
            onClick={toggleTheme}
          >
            {theme === "light"
              ? "🌙 Oscuro"
              : "☀️ Claro"}
          </button>

          {!isAuthenticated ? (
            <NavLink
              to="/login"
              className={getLinkClass}
              onClick={closeMenu}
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