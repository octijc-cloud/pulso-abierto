import type { CryptoPrice, SearchCriteria } from "../types/crypto";

/** Calcula la colección visible sin modificar el arreglo original. */
export function filterAndSort(data: CryptoPrice[], criteria: SearchCriteria): CryptoPrice[] {
  const term = criteria.texto.trim().toLowerCase();
  const filtered = data.filter(
    (c) => term === "" || c.name.toLowerCase().includes(term) || c.symbol.toLowerCase().includes(term),
  );

  return [...filtered].sort((a, b) => {
    if (criteria.orden === "precio-asc") return a.usd - b.usd;
    if (criteria.orden === "precio-desc") return b.usd - a.usd;
    return a.name.localeCompare(b.name, "es");
  });
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "USD" }).format(value);
}
