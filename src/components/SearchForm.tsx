import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ORDER_OPTIONS, searchSchema } from "../schemas/searchSchema";
import type { SearchCriteria } from "../types/crypto";

interface SearchFormProps {
  initialValues: SearchCriteria;
  disabled: boolean;
  onSubmit: (criteria: SearchCriteria) => void;
}

type FieldErrors = Partial<Record<"texto" | "orden", string>>;

export default function SearchForm({ initialValues, disabled, onSubmit }: SearchFormProps) {
  // Estado local: solo lo usa este componente
  const [texto, setTexto] = useState<string>(initialValues.texto);
  const [orden, setOrden] = useState<string>(initialValues.orden);
  const [errors, setErrors] = useState<FieldErrors>({});
  const textoRef = useRef<HTMLInputElement>(null);
  const ordenRef = useRef<HTMLSelectElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = searchSchema.safeParse({ texto, orden });

    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if ((key === "texto" || key === "orden") && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      if (fieldErrors.texto) textoRef.current?.focus();
      else ordenRef.current?.focus();
      return; // no se ejecuta la consulta
    }

    setErrors({});
    onSubmit(result.data);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="texto">Buscar por nombre o símbolo (opcional)</label>
        <input
          ref={textoRef}
          id="texto"
          name="texto"
          type="text"
          value={texto}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTexto(e.target.value)}
          aria-invalid={errors.texto ? true : undefined}
          aria-describedby={errors.texto ? "texto-error" : "texto-ayuda"}
          autoComplete="off"
        />
        <p id="texto-ayuda" className="field__help">
          Ejemplo: «bit» o «sol». Déjalo vacío para ver todas.
        </p>
        {errors.texto && (
          <p id="texto-error" className="field__error">
            <span aria-hidden="true">⚠️ </span>
            <strong>Error:</strong> {errors.texto}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="orden">Ordenar por</label>
        <select
          ref={ordenRef}
          id="orden"
          name="orden"
          value={orden}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setOrden(e.target.value)}
          aria-invalid={errors.orden ? true : undefined}
          aria-describedby={errors.orden ? "orden-error" : undefined}
        >
          {ORDER_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {errors.orden && (
          <p id="orden-error" className="field__error">
            <span aria-hidden="true">⚠️ </span>
            <strong>Error:</strong> {errors.orden}
          </p>
        )}
      </div>

      <button type="submit" disabled={disabled} aria-busy={disabled}>
        Consultar precios
      </button>
    </form>
  );
}
