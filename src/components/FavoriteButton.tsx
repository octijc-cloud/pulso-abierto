import { useFavoritesStore } from "../store/favoritesStore";
import type { CoinId } from "../types/crypto";

interface FavoriteButtonProps {
  coinId: CoinId;
  coinName: string;
}

export default function FavoriteButton({ coinId, coinName }: FavoriteButtonProps) {
  // Selectores: cada uno consulta solo lo que necesita
  const isFavorite = useFavoritesStore((s) => s.favoritos.includes(coinId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);

  return (
    <button type="button" className="secundario" aria-pressed={isFavorite} onClick={() => toggleFavorite(coinId)}>
      <span aria-hidden="true">{isFavorite ? "★ " : "☆ "}</span>
      Favorita<span className="visually-hidden">: {coinName}</span>
    </button>
  );
}
