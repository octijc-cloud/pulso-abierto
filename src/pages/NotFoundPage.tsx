import { Link } from "react-router-dom";

interface NotFoundPageProps {
  title?: string;
  message?: string;
}

export default function NotFoundPage({
  title = "Página no encontrada",
  message = "La dirección que ingresaste no existe en esta aplicación.",
}: NotFoundPageProps) {
  return (
    <section aria-labelledby="titulo-404" className="panel panel--wide">
      <h2 id="titulo-404">{title}</h2>
      <p>
        <span aria-hidden="true">🔎 </span>
        {message}
      </p>
      <p>
        <Link className="btn-link" to="/">
          Ir a la consulta de precios
        </Link>
      </p>
    </section>
  );
}
