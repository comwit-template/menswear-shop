"use client";
import { useMemo, useSyncExternalStore } from "react";
import { useUser } from "@/services/app/state/user";
import { useCart } from "@/services/app/state/cart";
import {
  formatMoney,
  type CartView,
  type ProductView,
  type SkuView,
} from "@/lib/commerce";
import {
  FREE_SHIPPING_FROM,
  SAMPLE_KEY,
  SHIPPING_FEE,
} from "@/lib/sample-shop/bag";
import { readText, writeText } from "@/lib/sample-shop/browser";
import { spendSampleCoupon } from "@/lib/sample-shop/content";
import { sampleShop } from "@/lib/shop-mode";

type Line = CartView["items"][number];
/** 견본 주문. 결제 없이 이 브라우저에만 남는다. */
export type SampleOrder = {
  id: string;
  orderedLabel: string;
  items: Pick<Line, "skuId" | "name" | "optionLabel" | "quantity" | "image">[];
  totalLabel: string;
};
type Saved = {
  height: number;
  likes: string[];
  bag: Line[];
  orders: SampleOrder[];
};

/** 이 브라우저에 남기는 값: 내 키, 찜, 로그인 전 장바구니, 견본 주문. 견본과 실제 상점은 따로 둔다. */
const KEY = sampleShop ? SAMPLE_KEY : "lowkey:shop:1";
const initial: Saved = { height: 0, likes: [], bag: [], orders: [] };

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(KEY, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(KEY, onChange);
  };
}
const raw = () => readText(KEY);
function read(value: string | null): Saved {
  try {
    const data = value ? JSON.parse(value) : null;
    if (Array.isArray(data?.likes) && Array.isArray(data?.bag))
      return { ...initial, ...data };
  } catch {
    // 깨진 값은 빈 상태로 시작한다.
  }
  return initial;
}
function save(change: Partial<Saved>) {
  writeText(KEY, JSON.stringify({ ...read(raw()), ...change }));
  window.dispatchEvent(new Event(KEY));
}

export function useShop() {
  const value = useSyncExternalStore(subscribe, raw, () => null);
  const data = useMemo(() => read(value), [value]);
  return {
    ...data,
    setHeight: (height: number) => save({ height }),
    toggle: (id: string) =>
      save({
        likes: data.likes.includes(id)
          ? data.likes.filter((liked) => liked !== id)
          : [id, ...data.likes],
      }),
  };
}

/** 로그인 전에는 이 브라우저, 로그인 뒤에는 서버 장바구니를 쓴다. */
export function useBag() {
  const { bag } = useShop();
  const member = useUser((s) => s.me.data);
  const { cart, actions, busy } = useCart((s) => ({
    cart: member ? s.cart.load(member.id) : s.cart,
    actions: s.actions,
    busy: s.isSaving,
  }));
  const items = member ? (cart.data?.items ?? []) : bag;
  const subtotal = items.reduce(
    (sum, line) => sum + line.quantity * line.unitPrice,
    0,
  );
  const shipping = member
    ? (cart.data?.shippingFee ?? 0)
    : subtotal > 0 && subtotal < FREE_SHIPPING_FROM
      ? SHIPPING_FEE
      : 0;
  async function change(line: Line, quantity: number) {
    if (member) return actions.setQuantity(line.skuId, quantity);
    const current = read(raw()).bag;
    const next = current.some((item) => item.skuId === line.skuId)
      ? current.map((item) =>
          item.skuId === line.skuId ? { ...line, quantity } : item,
        )
      : [...current, { ...line, quantity }];
    save({ bag: next.filter((item) => item.quantity > 0) });
    return true;
  }
  async function add(product: ProductView, sku: SkuView, quantity: number) {
    const total =
      quantity + (items.find((line) => line.skuId === sku.id)?.quantity ?? 0);
    if (total > Math.min(99, sku.available)) return false;
    const color = sku.options.find((option) => option.name === "색상")?.value;
    return change(
      {
        skuId: sku.id,
        productId: product.id,
        image: colorImage(product, color) ?? null,
        name: product.name,
        quantity,
        unitPrice: sku.price,
        priceLabel: formatMoney(sku.price),
        available: sku.available,
        purchasable: true,
        optionLabel: sku.optionLabel,
      },
      total,
    );
  }
  function placeSampleOrder(coupon?: { id: string; discount: number }) {
    const order: SampleOrder = {
      id: String(Date.now()),
      orderedLabel: new Date().toLocaleDateString("ko-KR", {
        month: "long",
        day: "numeric",
      }),
      items: items.map(({ skuId, name, optionLabel, quantity, image }) => ({
        skuId,
        name,
        optionLabel,
        quantity,
        image,
      })),
      totalLabel: formatMoney(subtotal + shipping - (coupon?.discount ?? 0)),
    };
    if (coupon) spendSampleCoupon(coupon.id);
    save({ bag: [], orders: [order, ...read(raw()).orders].slice(0, 10) });
    return order;
  }
  return {
    items,
    member,
    subtotal,
    shipping,
    total: subtotal + shipping,
    busy: busy || Boolean(member && cart.isLoading),
    error: member ? cart.error : null,
    change,
    add,
    placeSampleOrder,
    guest: bag,
    discardGuest: (skuId: string) =>
      save({ bag: read(raw()).bag.filter((line) => line.skuId !== skuId) }),
  };
}

/** 색상에 연결된 사진. 연결이 없으면 첫 사진. */
export function colorImage(product: ProductView, color: string | undefined) {
  const url = product.detail.colors.find((item) => item.name === color)?.image;
  return product.images.find((image) => image.url === url) ?? product.images[0];
}
export function lengths(product: ProductView) {
  return [
    ...new Set(
      product.skus.flatMap((sku) =>
        sku.options
          .filter((option) => option.name === "기장")
          .map((option) => option.value),
      ),
    ),
  ];
}
/** 키 세 구간. 짧은 기장부터 순서대로 맞춘다. */
export const heightRanges = ["162cm까지", "163–168cm", "169cm부터"] as const;
export const heightRange = (height: number) =>
  height > 168 ? 2 : height > 162 ? 1 : 0;
export function suggested(product: ProductView, height: number) {
  const options = lengths(product);
  return options[heightRange(height)] ?? options[0];
}
