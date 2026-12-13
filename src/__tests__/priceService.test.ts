import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPrices } from "../services/priceService";

describe("priceService.fetchPrices", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("con una respuesta exitosa devuelve los datos adaptados a la forma de la aplicación", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ bitcoin: { usd: 100 }, ethereum: { usd: 50 }, solana: { usd: 5 } }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchPrices();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain("ids=bitcoin,ethereum,solana&vs_currencies=usd");
    expect(result.map((c) => c.id)).toEqual(["bitcoin", "ethereum", "solana"]);
    expect(result[0]).toMatchObject({ id: "bitcoin", name: "Bitcoin", symbol: "BTC", usd: 100 });
  });

  it("omite las monedas que no traen precio en la respuesta", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ bitcoin: { usd: 1 } }) }));

    const result = await fetchPrices();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("bitcoin");
  });

  it("con ok: false rechaza con un error que indica el estado HTTP", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }));

    await expect(fetchPrices()).rejects.toThrow(/500/);
  });
});
