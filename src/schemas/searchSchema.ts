import { z } from "zod";

export const ORDER_OPTIONS = [
  { value: "nombre", label: "Nombre (A-Z)" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
] as const;

const ordenValues = ["nombre", "precio-asc", "precio-desc"] as const;

export const searchSchema = z.object({
  // Se eliminan espacios; vacío = sin filtro, o entre 2 y 20 caracteres.
  texto: z
    .string()
    .trim()
    .max(20, "El texto no puede superar los 20 caracteres.")
    .refine((v) => v.length === 0 || v.length >= 2, {
      message: "Escribe al menos 2 caracteres o deja el campo vacío para ver todas.",
    }),
  orden: z.enum(ordenValues, {
    errorMap: () => ({ message: "Selecciona una opción de orden válida." }),
  }),
});

export type SearchFormValues = z.infer<typeof searchSchema>;
