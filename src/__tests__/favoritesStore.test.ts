import { beforeEach, describe, expect, it } from "vitest";
import { FAVORITES_STORAGE_KEY, useFavoritesStore } from "../store/favoritesStore";

describe("Store de favoritos", () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoritos: [] });
  });

  it("agrega y quita favoritos sin mutar el arreglo anterior", () => {
    const { toggleFavorite } = useFavoritesStore.getState();
    const antes = useFavoritesStore.getState().favoritos;

    toggleFavorite("bitcoin");
    const despues = useFavoritesStore.getState().favoritos;
    expect(despues).toEqual(["bitcoin"]);
    expect(despues).not.toBe(antes);
    expect(antes).toEqual([]);

    toggleFavorite("bitcoin");
    expect(useFavoritesStore.getState().favoritos).toEqual([]);
  });

  it("persiste únicamente los favoritos en localStorage", () => {
    useFavoritesStore.getState().toggleFavorite("solana");

    const guardado = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "{}");
    expect(Object.keys(guardado.state)).toEqual(["favoritos"]);
    expect(guardado.state.favoritos).toEqual(["solana"]);
  });

  it("al recuperar datos guardados descarta ids desconocidos y duplicados", async () => {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify({ state: { favoritos: ["bitcoin", "dogecoin", "bitcoin", 42] }, version: 0 }),
    );

    await useFavoritesStore.persist.rehydrate();

    expect(useFavoritesStore.getState().favoritos).toEqual(["bitcoin"]);
  });
});
