import SearchForm from "../components/SearchForm";
import StatusMessage from "../components/StatusMessage";
import CryptoList from "../components/CryptoList";
import { useFavoritesStore } from "../store/favoritesStore";
import type { CryptoPrice, FetchStatus, SearchCriteria, UiStatus } from "../types/crypto";

interface HomePageProps {
  criteria: SearchCriteria;
  fetchStatus: FetchStatus;
  error: string | null;
  visibles: CryptoPrice[];
  isLoading: boolean;
  onSearch: (criteria: SearchCriteria) => void;
  onRetry: () => void;
}

export default function HomePage({
  criteria,
  fetchStatus,
  error,
  visibles,
  isLoading,
  onSearch,
  onRetry,
}: HomePageProps) {
  // Cantidad de favoritos: dato derivado de la colección del store
  const cantidadFavoritos = useFavoritesStore((s) => s.favoritos.length);

  // Estado de interfaz derivado del estado de la consulta y de la colección visible
  let uiStatus: UiStatus;
  if (fetchStatus === "inicial") uiStatus = "inicial";
  else if (fetchStatus === "carga") uiStatus = "carga";
  else if (fetchStatus === "error") uiStatus = "error";
  else uiStatus = visibles.length === 0 ? "vacio" : "resultado";

  return (
    <>
      <section aria-labelledby="titulo-consulta" className="panel">
        <h2 id="titulo-consulta">Realizar consulta</h2>
        <SearchForm initialValues={criteria} disabled={isLoading} onSubmit={onSearch} />
      </section>

      <section aria-labelledby="titulo-estado" className="panel">
        <h2 id="titulo-estado">Estado de la consulta</h2>
        <StatusMessage status={uiStatus} detail={error} onRetry={onRetry} />
      </section>

      <section aria-labelledby="titulo-resultados" className="panel panel--wide">
        <h2 id="titulo-resultados">
          Resultados{uiStatus === "resultado" ? ` (${visibles.length})` : ""}
        </h2>
        {uiStatus === "resultado" && (
          <>
            <p>Favoritas marcadas: {cantidadFavoritos}</p>
            <CryptoList coins={visibles} />
          </>
        )}
        {uiStatus !== "resultado" && <p className="muted">Aún no hay datos para mostrar.</p>}
      </section>
    </>
  );
}
