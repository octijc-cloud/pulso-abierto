import CryptoCard from "./CryptoCard";
import type { CryptoPrice } from "../types/crypto";

interface CryptoListProps {
  coins: CryptoPrice[];
}

export default function CryptoList({ coins }: CryptoListProps) {
  return (
    <div className="resultados">
      {coins.map((coin) => (
        <CryptoCard key={coin.id} coin={coin} />
      ))}
    </div>
  );
}
