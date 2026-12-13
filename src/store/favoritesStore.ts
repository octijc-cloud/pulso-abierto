import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isCoinId } from "../data/catalog";
import type { CoinId } from "../types/crypto";

interface FavoritesState {
  favoritos: CoinId[];
  toggleFavorite: (id: CoinId) => void;
}

type PersistedFavorites = Pick<FavoritesState, "favoritos">;

export const FAVORITES_STORAGE_KEY = "pulso-abierto-favoritos";

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoritos: [],
      // Actualización inmutable: se crea un arreglo nuevo, nunca se modifica el anterior
      toggleFavorite: (id) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((x) => x !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: FAVORITES_STORAGE_KEY,
      // Solo se guardan los favoritos (no las acciones ni otros estados)
      partialize: (state): PersistedFavorites => ({ favoritos: state.favoritos }),
      // Al recuperar datos guardados se descartan ids desconocidos o duplicados
      merge: (persisted, current) => {
        const saved = (persisted as Partial<PersistedFavorites> | undefined)?.favoritos;
        const validos = Array.isArray(saved)
          ? saved.filter((id): id is CoinId => typeof id === "string" && isCoinId(id))
          : [];
        return { ...current, favoritos: Array.from(new Set(validos)) };
      },
    },
  ),
);
