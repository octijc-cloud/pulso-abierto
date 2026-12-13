import { Link } from "react-router-dom";
import { formatUsd } from "../utils/filterCoins";
import type { CryptoPrice } from "../types/crypto";
import FavoriteButton from "./FavoriteButton";

interface CryptoCardProps {
  coin: CryptoPrice;
}

export default function CryptoCard({ coin }: CryptoCardProps) {
  return (
    <article className="card">
      <h3>
        {coin.name} <span className="card__symbol">({coin.symbol})</span>
      </h3>
      <dl>
        <dt>Precio actual (USD)</dt>
        <dd>{formatUsd(coin.usd)}</dd>
      </dl>
      <div className="card__actions">
        <Link className="btn-link" to={`/criptomonedas/${coin.id}`}>
          Ver detalle de {coin.name}
        </Link>
        <FavoriteButton coinId={coin.id} coinName={coin.name} />
      </div>
    </article>
  );
}
