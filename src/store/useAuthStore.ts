import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  LoginCredentials,
  User,
} from "../types/auth.types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (credentials) => {
        const validEmail = "demo@peruexplora.com";
        const validPassword = "123456";

        const credentialsAreValid =
          credentials.email === validEmail &&
          credentials.password === validPassword;

        if (!credentialsAreValid) {
          return false;
        }

        set({
          user: {
            id: 1,
            name: "Usuario Demo",
            email: validEmail,
          },
          isAuthenticated: true,
        });

        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "peru-explora-auth",
    },
  ),
);