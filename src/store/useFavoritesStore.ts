import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Destination } from "../types/destination.types";

interface FavoritesState {
  favorites: Destination[];
  addFavorite: (destination: Destination) => void;
  removeFavorite: (destinationId: number) => void;
  isFavorite: (destinationId: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (destination) => {
        const alreadyExists = get().favorites.some(
          (favorite) => favorite.id === destination.id,
        );

        if (alreadyExists) {
          return;
        }

        set((state) => ({
          favorites: [...state.favorites, destination],
        }));
      },

      removeFavorite: (destinationId) => {
        set((state) => ({
          favorites: state.favorites.filter(
            (favorite) => favorite.id !== destinationId,
          ),
        }));
      },

      isFavorite: (destinationId) => {
        return get().favorites.some(
          (favorite) => favorite.id === destinationId,
        );
      },
    }),
    {
      name: "peru-explora-favorites",
    },
  ),
);