import { COINS } from "../data/catalog";
import type { CryptoPrice, PriceApiResponse } from "../types/crypto";

const API_URL = "https://api.coingecko.com/api/v3/simple/price";

/**
 * Capa de servicios: único lugar que conoce la URL de la API y los detalles de fetch.
 * - realiza la solicitud con fetch (admite cancelación mediante `signal`)
 * - comprueba response.ok
 * - procesa el JSON y lo adapta a la forma que usa la interfaz (CryptoPrice[])
 * Para probar el estado de error manualmente: abrir la app con ?simular=error
 */
export async function fetchPrices(signal?: AbortSignal): Promise<CryptoPrice[]> {
  if (new URLSearchParams(window.location.search).get("simular") === "error") {
    throw new Error("Error simulado");
  }

  const ids = COINS.map((c) => c.id).join(",");
  const response = await fetch(`${API_URL}?ids=${ids}&vs_currencies=usd`, { signal });
  if (!response.ok) {
    throw new Error(`El servicio respondió con HTTP ${response.status}`);
  }

  const data: PriceApiResponse = await response.json();

  // Transformación: { bitcoin: { usd } } -> [{ id, name, symbol, description, usd }]
  const result: CryptoPrice[] = [];
  for (const coin of COINS) {
    const usd = data[coin.id]?.usd;
    if (typeof usd === "number") {
      result.push({ ...coin, usd });
    }
  }
  return result;
}
