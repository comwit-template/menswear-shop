import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

/** 서버 렌더에서는 저장된 값을 읽지 않으므로 화면이 읽는 snapshot 을 바로 부른다. */
async function openShop(localStorage: Partial<Storage>) {
  vi.stubGlobal("window", new EventTarget());
  vi.stubGlobal("localStorage", localStorage);
  vi.doMock("react", async (load) => ({
    ...(await load<typeof import("react")>()),
    useSyncExternalStore: (_: unknown, read: () => unknown) => read(),
  }));
  const { useShop } = await import("@/services/app/state/shop");
  return () => {
    let shop!: ReturnType<typeof useShop>;
    renderToStaticMarkup(
      createElement(() => {
        shop = useShop();
        return null;
      }),
    );
    return shop;
  };
}

it("remembers the height and saved items in this browser", async () => {
  const saved = new Map<string, string>();
  const read = await openShop({
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => void saved.set(key, value),
  });
  read().setHeight(165);
  read().toggle("wide-denim");
  expect(read()).toMatchObject({ height: 165, likes: ["wide-denim"] });
  read().toggle("wide-denim");
  expect(read().likes).toEqual([]);
  expect(saved.size).toBe(1);
});

it("still works in this tab when the browser blocks storage", async () => {
  const blocked = () => {
    throw new DOMException("denied", "SecurityError");
  };
  const read = await openShop({ getItem: blocked, setItem: blocked });
  expect(read().likes).toEqual([]);
  read().toggle("cable-knit");
  expect(read().likes).toEqual(["cable-knit"]);
});

it("starts empty when the saved value is broken", async () => {
  const read = await openShop({ getItem: () => "{broken" });
  expect(read()).toMatchObject({ height: 0, likes: [], bag: [], orders: [] });
});
