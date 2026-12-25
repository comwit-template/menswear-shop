import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

const line = {
  skuId: "sku",
  productId: "product",
  image: null,
  name: "Loaded trousers",
  quantity: 1,
  unitPrice: 10000,
  priceLabel: "10,000원",
  available: 3,
  purchasable: true,
  optionLabel: "M",
};
vi.mock("@/services/app/state/user", () => ({
  useUser: () => ({ id: "member" }),
}));
vi.mock("@/services/app/state/cart", () => ({
  useCart: () => ({
    cart: { data: { items: [line], subtotal: 10000, shippingFee: 3000 } },
    busy: false,
  }),
}));
vi.mock("@/services/app/state/checkout", () => ({
  useCheckout: () => ({ widget: { data: null }, actions: {} }),
}));
vi.mock("@/services/app/state/coupons", () => ({
  useCoupons: () => ({ data: [] }),
}));
import { CheckoutSection } from "@/services/app/page/checkout/checkout-section";

it("matches the server HTML even when the header has already loaded the cart", () => {
  // 느린 기기에서는 주문서를 맞추기 전에 머리글이 장바구니를 받는다. 첫 그림에 넣으면 React #418 이 난다.
  const html = renderToStaticMarkup(createElement(CheckoutSection));
  expect(html).toContain("장바구니를 불러오는 중입니다.");
  expect(html).not.toContain("Loaded trousers");
});
