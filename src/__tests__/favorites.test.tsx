import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import CryptoCard from "../components/CryptoCard";
import { useFavoritesStore } from "../store/favoritesStore";
import { PRICES } from "./testData";

describe("Favoritos (componente)", () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoritos: [] });
  });

  it("permite marcar y desmarcar una criptomoneda y refleja el cambio en la interfaz", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <CryptoCard coin={PRICES[0]} />
      </MemoryRouter>,
    );

    const boton = screen.getByRole("button", { name: /favorita\s*:\s*bitcoin/i });
    expect(boton).toHaveAttribute("aria-pressed", "false");

    await user.click(boton);
    expect(boton).toHaveAttribute("aria-pressed", "true");

    await user.click(boton);
    expect(boton).toHaveAttribute("aria-pressed", "false");
  });
});
