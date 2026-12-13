import type { UiStatus } from "../types/crypto";

interface StatusMessageProps {
  status: UiStatus;
  detail?: string | null;
  onRetry?: () => void;
}

const CONTENT: Record<UiStatus, { icon: string; title: string; text: string }> = {
  inicial: {
    icon: "ℹ️",
    title: "Sin consulta",
    text: "Todavía no se realizó ninguna consulta. Presiona «Consultar precios».",
  },
  carga: {
    icon: "",
    title: "Cargando…",
    text: "Consultando precios en CoinGecko, un momento por favor.",
  },
  resultado: {
    icon: "✅",
    title: "Consulta exitosa",
    text: "Se obtuvieron los precios correctamente.",
  },
  vacio: {
    icon: "📭",
    title: "Sin resultados",
    text: "La consulta fue correcta, pero ninguna criptomoneda coincide con tu búsqueda. Prueba con otro texto.",
  },
  error: {
    icon: "⚠️",
    title: "No se pudo completar la consulta",
    text: "Ocurrió un problema al contactar el servicio. Revisa tu conexión y vuelve a intentarlo.",
  },
};

export default function StatusMessage({ status, detail, onRetry }: StatusMessageProps) {
  const c = CONTENT[status];
  return (
    <div role="status" aria-live="polite" className={`estado estado--${status}`}>
      {status === "carga" ? (
        <span className="spinner" aria-hidden="true" />
      ) : (
        <span className="estado__icono" aria-hidden="true">
          {c.icon}
        </span>
      )}
      <div className="estado__texto">
        <strong className="estado__titulo">{c.title}</strong>
        <p className="estado__mensaje">
          {c.text}
          {status === "error" && detail ? ` (${detail})` : ""}
        </p>
        {status === "error" && onRetry && (
          <button type="button" className="secundario" onClick={onRetry}>
            Volver a intentar
          </button>
        )}
      </div>
    </div>
  );
}
