import { useMemo, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { usePrices } from "./hooks/usePrices";
import { filterAndSort } from "./utils/filterCoins";
import type { SearchCriteria } from "./types/crypto";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  // Estado de la consulta (se conserva al ir al detalle y volver). Los favoritos viven en el store de Zustand.
  const [criteria, setCriteria] = useState<SearchCriteria>({ texto: "", orden: "nombre" });
  const prices = usePrices();

  // Datos derivados: no se guardan en estado
  const visibles = useMemo(() => filterAndSort(prices.data, criteria), [prices.data, criteria]);

  function handleSearch(next: SearchCriteria) {
    setCriteria(next);
    prices.load();
  }

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>

      <header className="site-header">
        <h1>Pulso Abierto</h1>
        <p>Consulta de información pública: precio actual de Bitcoin, Ethereum y Solana en dólares estadounidenses (USD).</p>
        <nav aria-label="Principal">
          <Link to="/">Consulta de precios</Link>
        </nav>
      </header>

      <main id="contenido">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                criteria={criteria}
                fetchStatus={prices.status}
                error={prices.error}
                visibles={visibles}
                isLoading={prices.isLoading}
                onSearch={handleSearch}
                onRetry={prices.load}
              />
            }
          />
          <Route path="/criptomonedas/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>
          Fuente de los datos:{" "}
          <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">
            CoinGecko API pública
          </a>
          . Precios expresados en USD. Prototipo · Pulso Abierto.
        </p>
      </footer>
    </>
  );
}
