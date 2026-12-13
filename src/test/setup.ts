import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

/**
 * Algunas versiones de Node (25+) definen un `localStorage` global propio que queda
 * sin valor cuando no se pasa --localstorage-file y tapa el de jsdom.
 * Si ocurre, se reemplaza por un almacenamiento en memoria equivalente.
 */
function createMemoryStorage(): Storage {
  let data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => {
      data = new Map();
    },
    getItem: (key: string) => (data.has(key) ? (data.get(key) as string) : null),
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    removeItem: (key: string) => {
      data.delete(key);
    },
    setItem: (key: string, value: string) => {
      data.set(key, String(value));
    },
  };
}

function storageIsBroken(): boolean {
  try {
    return typeof globalThis.localStorage?.clear !== "function";
  } catch {
    return true;
  }
}

if (storageIsBroken()) {
  const storage = createMemoryStorage();
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true, writable: true });
  if (typeof window !== "undefined") {
    Object.defineProperty(window, "localStorage", { value: storage, configurable: true, writable: true });
  }
}

afterEach(() => {
  cleanup();
});
