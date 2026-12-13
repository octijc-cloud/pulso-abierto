import type { CoinId, CoinInfo } from "../types/crypto";

export const COINS: readonly CoinInfo[] = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    description: "La primera criptomoneda descentralizada, creada en 2009. Funciona como reserva de valor digital.",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    description: "Plataforma de contratos inteligentes sobre la que se construyen aplicaciones descentralizadas.",
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    description: "Red de alto rendimiento orientada a transacciones rápidas y de bajo costo.",
  },
];

export function isCoinId(value: string): value is CoinId {
  return COINS.some((c) => c.id === value);
}

export function findCoin(id: string): CoinInfo | undefined {
  return COINS.find((c) => c.id === id);
}
