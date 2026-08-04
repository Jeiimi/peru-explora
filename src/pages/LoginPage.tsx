import { useState } from "react";
import type { FormEvent } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const destinationAfterLogin =
    (location.state as { from?: string } | null)?.from ??
    "/perfil";

  const login = useAuthStore((state) => state.login);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/perfil" replace />;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Completa el correo y la contraseña.");
      return;
    }

    const loginWasSuccessful = login({
      email,
      password,
    });

    if (!loginWasSuccessful) {
      setError("El correo o la contraseña son incorrectos.");
      return;
    }

    navigate(destinationAfterLogin, {
      replace: true,
    });
  }

  return (
    <div className="page">
      <div className="container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h1>Iniciar sesión</h1>

          <p>
            Usa las credenciales de prueba para ingresar.
          </p>

          <div className="demo-credentials">
            <strong>Correo:</strong>
            <span>demo@peruexplora.com</span>

            <strong>Contraseña:</strong>
            <span>123456</span>
          </div>

          <label htmlFor="email">
            Correo electrónico
          </label>

          <input
            id="email"
            type="email"
            placeholder="ejemplo@correo.com"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
          />

          <label htmlFor="password">
            Contraseña
          </label>

          <input
            id="password"
            type="password"
            placeholder="Escribe tu contraseña"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button className="button login-form__button" type="submit">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
} 