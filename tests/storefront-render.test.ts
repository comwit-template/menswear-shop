import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import type { StorefrontView } from "@/lib/storefront";
const state = vi.hoisted(() => ({
  home: {
    name: "Shop",
    banners: [],
    collections: [],
    looks: [],
    categories: [],
  } as StorefrontView,
}));
vi.mock("@/services/app/state/catalog", () => ({
  useCatalog: (select: (state: unknown) => unknown) =>
    select({ home: { suspend: () => ({ data: state.home }) } }),
}));
import { HomeContent } from "@/services/app/page/home/content";
it("puts administrator banners before the real shopping content and omits the banner container when absent", () => {
  state.home = {
    name: "Shop",
    banners: [
      {
        image: { url: "/test-banner.webp", width: 1200, height: 600 },
        alt: "Registered banner",
        href: "/products",
        enabled: true,
      },
    ],
    collections: [],
    looks: [],
    categories: [
      { id: "category", name: "Registered category", slug: "category" },
    ],
  };
  const render = () =>
    renderToStaticMarkup(
      createElement(HomeContent, {
        newArrivals: createElement(
          "section",
          { "data-testid": "products" },
          "Products",
        ),
      }),
    );
  const html = render();
  expect(html.indexOf('aria-label="스토어 배너"')).toBeLessThan(
    html.indexOf('aria-label="상품 카테고리"'),
  );
  expect(html).toContain('alt="Registered banner"');
  expect(html).toContain('href="/products"');
  // 문구가 없는 배너는 사진 전체가 링크다.
  expect(html).not.toContain("lk-copy");
  state.home.banners[0].title = "Winter";
  expect(render()).toMatch(/lk-copy.*<h2>Winter<\/h2>/);
  state.home.banners = [];
  const empty = render();
  expect(empty).not.toContain("lk-campaign");
  expect(empty).not.toContain("<img");
  expect(empty).toContain('data-testid="products"');
});
