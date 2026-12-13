import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { fetchPrices } from "../services/priceService";
import { useFavoritesStore } from "../store/favoritesStore";
import type { CryptoPrice } from "../types/crypto";
import { PRICES } from "./testData";

// Nunca se llama a CoinGecko desde las pruebas: se reemplaza el servicio
vi.mock("../services/priceService", () => ({ fetchPrices: vi.fn() }));
const fetchPricesMock = vi.mocked(fetchPrices);

function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Aplicación", () => {
  beforeEach(() => {
    fetchPricesMock.mockReset();
    localStorage.clear();
    useFavoritesStore.setState({ favoritos: [] });
  });

  it("muestra carga y luego el resultado exitoso", async () => {
    const user = userEvent.setup();
    let resolver!: (data: CryptoPrice[]) => void;
    fetchPricesMock.mockReturnValueOnce(new Promise<CryptoPrice[]>((resolve) => (resolver = resolve)));
    renderApp();

    await user.click(screen.getByRole("button", { name: /consultar precios/i }));
    expect(screen.getByText("Cargando…")).toBeInTheDocument();

    await act(async () => {
      resolver(PRICES);
    });

    expect(await screen.findByRole("heading", { level: 3, name: /bitcoin/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /resultados \(3\)/i })).toBeInTheDocument();
  });

  it("informa la ausencia de datos cuando la respuesta viene vacía", async () => {
    const user = userEvent.setup();
    fetchPricesMock.mockResolvedValueOnce([]);
    renderApp();

    await user.click(screen.getByRole("button", { name: /consultar precios/i }));

    expect(await screen.findByText(/sin resultados/i)).toBeInTheDocument();
  });

  it("ante un error muestra un mensaje comprensible y permite reintentar", async () => {
    const user = userEvent.setup();
    fetchPricesMock.mockRejectedValueOnce(new Error("HTTP 500")).mockResolvedValueOnce(PRICES);
    renderApp();

    await user.click(screen.getByRole("button", { name: /consultar precios/i }));
    expect(await screen.findByText(/no se pudo completar la consulta/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /volver a intentar/i }));

    expect(await screen.findByRole("heading", { level: 3, name: /bitcoin/i })).toBeInTheDocument();
    expect(screen.queryByText(/no se pudo completar la consulta/i)).not.toBeInTheDocument();
  });

  it("un favorito marcado en el listado se ve también en la página de detalle", async () => {
    const user = userEvent.setup();
    fetchPricesMock.mockResolvedValue(PRICES);
    renderApp();

    await user.click(screen.getByRole("button", { name: /consultar precios/i }));
    await screen.findByRole("heading", { level: 3, name: /bitcoin/i });

    await user.click(screen.getByRole("button", { name: /favorita\s*:\s*bitcoin/i }));
    expect(screen.getByText(/favoritas marcadas: 1/i)).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /ver detalle de bitcoin/i }));

    expect(await screen.findByRole("heading", { level: 2, name: /bitcoin \(btc\)/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /favorita\s*:\s*bitcoin/i })).toHaveAttribute("aria-pressed", "true");
  });

  it("muestra la página 404 para direcciones inexistentes", () => {
    renderApp("/ruta-que-no-existe");
    expect(screen.getByRole("heading", { name: /página no encontrada/i })).toBeInTheDocument();
  });
});
