import { useCallback, useEffect, useState } from "react";
import { fetchPrices } from "../services/priceService";
import type { CryptoPrice, FetchStatus } from "../types/crypto";

interface PricesState {
  status: FetchStatus;
  data: CryptoPrice[];
  error: string | null;
}

/**
 * Coordina la consulta de precios.
 * - autoStart=false: espera a que se llame load() (estado inicial).
 * - autoStart=true: consulta al montar (útil en la página de detalle).
 * Los resultados desactualizados se descartan con la bandera `cancelled` y se cancela la solicitud.
 */
export function usePrices(autoStart = false) {
  const [requestId, setRequestId] = useState(autoStart ? 1 : 0);
  const [state, setState] = useState<PricesState>({
    status: autoStart ? "carga" : "inicial",
    data: [],
    error: null,
  });

  useEffect(() => {
    if (requestId === 0) return;

    // Consulta vigente: si el efecto se limpia, la respuesta anterior se descarta y se cancela
    let cancelled = false;
    const controller = new AbortController();
    setState((prev) => ({ ...prev, status: "carga", error: null }));

    fetchPrices(controller.signal)
      .then((data) => {
        if (!cancelled) setState({ status: "exito", data, error: null });
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          const message = e instanceof Error ? e.message : "Error desconocido";
          setState({ status: "error", data: [], error: message });
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [requestId]);

  const load = useCallback(() => setRequestId((n) => n + 1), []);

  return { ...state, isLoading: state.status === "carga", load };
}
