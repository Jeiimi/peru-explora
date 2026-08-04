import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import DestinationsPage from "../pages/DestinationsPage";
import DestinationDetailPage from "../pages/DestinationDetailPage";
import LoginPage from "../pages/LoginPage";
import FavoritesPage from "../pages/FavoritesPage";
import ProfilePage from "../pages/ProfilePage";
import NotFoundPage from "../pages/NotFoundPage";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/destinos"
        element={<DestinationsPage />}
      />

      <Route
        path="/destinos/:id"
        element={<DestinationDetailPage />}
      />

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/favoritos"
        element={
          <ProtectedRoute>
            <FavoritesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}