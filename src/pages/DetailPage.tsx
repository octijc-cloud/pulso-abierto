import { Link, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton";
import StatusMessage from "../components/StatusMessage";
import { findCoin } from "../data/catalog";
import { usePrices } from "../hooks/usePrices";
import { formatUsd } from "../utils/filterCoins";
import type { CoinInfo } from "../types/crypto";
import NotFoundPage from "./NotFoundPage";

export default function DetailPage() {
  const { id = "" } = useParams<{ id: string }>();
  const coin = findCoin(id);

  if (!coin) {
    return (
      <NotFoundPage
        title="Criptomoneda no encontrada"
        message={`No existe una criptomoneda con el identificador «${id}». Las admitidas son Bitcoin, Ethereum y Solana.`}
      />
    );
  }
  return <CoinDetail coin={coin} />;
}

function CoinDetail({ coin }: { coin: CoinInfo }) {
  // Consulta al montar: permite recargar la página o entrar por enlace directo
  const { status, data, error, load } = usePrices(true);
  const price = data.find((c) => c.id === coin.id);

  let content;
  if (status === "carga" || status === "inicial") {
    content = <StatusMessage status="carga" />;
  } else if (status === "error") {
    content = <StatusMessage status="error" detail={error} onRetry={load} />;
  } else if (!price) {
    content = <StatusMessage status="vacio" />;
  } else {
    content = (
      <dl className="detail">
        <dt>Precio actual (USD)</dt>
        <dd className="detail__price">{formatUsd(price.usd)}</dd>
      </dl>
    );
  }

  return (
    <section aria-labelledby="titulo-detalle" className="panel panel--wide">
      <p>
        <Link to="/">← Volver a la consulta</Link>
      </p>
      <h2 id="titulo-detalle">
        {coin.name} ({coin.symbol})
      </h2>
      <p>{coin.description}</p>
      <p>
        <FavoriteButton coinId={coin.id} coinName={coin.name} />
      </p>
      {content}
    </section>
  );
}
