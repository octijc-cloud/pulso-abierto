export type CoinId = "bitcoin" | "ethereum" | "solana";

/** Información estática de cada criptomoneda admitida por la app. */
export interface CoinInfo {
  id: CoinId;
  name: string;
  symbol: string;
  description: string;
}

/** Forma de la respuesta de CoinGecko /simple/price. */
export type PriceApiResponse = Partial<Record<CoinId, { usd?: number }>>;

/** Dato que usa la aplicación: info estática + precio en USD. */
export interface CryptoPrice extends CoinInfo {
  usd: number;
}

export type OrderBy = "nombre" | "precio-asc" | "precio-desc";

export interface SearchCriteria {
  texto: string;
  orden: OrderBy;
}

/** Estado de la operación de consulta (lo expone el hook usePrices). */
export type FetchStatus = "inicial" | "carga" | "exito" | "error";

/** Estado que comunica la interfaz (se deriva de FetchStatus y de la colección visible). */
export type UiStatus = "inicial" | "carga" | "resultado" | "vacio" | "error";
