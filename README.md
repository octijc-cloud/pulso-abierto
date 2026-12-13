# Pulso Abierto

Aplicación web que consulta el precio actual de **Bitcoin, Ethereum y Solana** en dólares estadounidenses (USD). Permite filtrar y ordenar los resultados, ver el detalle de cada criptomoneda y marcar favoritas, que se conservan al recargar la página.

🔗 **Aplicación publicada:** <https://TU-PROYECTO.vercel.app> _(reemplazar por la URL real de Vercel)_
📦 **Repositorio:** <https://github.com/TU-USUARIO/TU-REPOSITORIO> _(reemplazar)_

## Tecnologías principales
- React 18 + TypeScript
- Vite (desarrollo y build)
- React Router (navegación: listado, detalle y 404)
- Zustand con middleware `persist` (favoritos, guardados en `localStorage`)
- Zod (validación del formulario)
- Vitest + Testing Library (pruebas)
- API pública de [CoinGecko](https://www.coingecko.com/) (`/simple/price`)
- Vercel (publicación)

## Requisitos
Node.js 18 o superior (recomendado: Node 22 LTS) y npm.

## Instalación y uso
```bash
npm install          # instala las dependencias
npm run dev          # servidor de desarrollo en http://localhost:5173
npm run test         # ejecuta las pruebas una vez (vitest run)
npm run build        # comprueba tipos (tsc --noEmit) y genera dist/
npm run preview      # sirve el build en http://localhost:4173
```
El proyecto no define un script `lint`.

## Variables de entorno
No se utilizan. La API de CoinGecko se consulta sin clave.

## Estructura
```
src/
  App.tsx, main.tsx          estructura general y rutas
  pages/                     HomePage, DetailPage, NotFoundPage
  components/                SearchForm, StatusMessage, CryptoList, CryptoCard, FavoriteButton
  hooks/usePrices.ts         coordina la consulta (carga, éxito, error, reintento, cancelación)
  services/priceService.ts   acceso a la API (fetch, response.ok, transformación)
  store/favoritesStore.ts    store de Zustand con persistencia
  schemas/searchSchema.ts    validación con Zod
  __tests__/                 pruebas automatizadas
vercel.json                  reescritura a index.html para que las rutas del SPA funcionen al recargar
```

## Despliegue en Vercel
- Framework: **Vite** · Comando de build: `npm run build` · Directorio de salida: `dist`.
- `vercel.json` redirige cualquier ruta a `index.html`, de modo que `/criptomonedas/bitcoin` puede abrirse o recargarse directamente.

## Mejora de mantenibilidad (Actividad 4)
- **Problema identificado:** el tipo del estado de la consulta (`"inicial" | "carga" | "exito" | "error"`) estaba escrito dos veces: como alias local en `hooks/usePrices.ts` y como unión literal en las propiedades de `pages/HomePage.tsx`. Cambiar un estado obligaba a recordar editar ambos lugares.
- **Cambio realizado:** se definió un único tipo `FetchStatus` en `src/types/crypto.ts` y tanto el hook como la página lo importan. No cambia el comportamiento.
- **Cómo se comprobó que no hubo regresiones:** `npm run build` (el compilador de TypeScript verifica todos los usos), `npm run test` (las 12 pruebas (consulta, carga, error con reintento, vacío, favoritos y servicio) siguen pasando) y una prueba manual de los estados de carga, resultado, vacío y error.

## Verificación final
> Completar con tus datos reales después de ejecutar cada paso.

- Pruebas ejecutadas (`npm run test`): [ ] — resultado: ______ (por ejemplo, 12 pruebas pasando)
- Build generado correctamente (`npm run build`): [ ]
- Preview comprobado (`npm run preview`): [ ]
- Despliegue realizado en Vercel: [ ] — URL: ______
- Fecha de verificación: ______
