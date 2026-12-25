import type { CartView } from "@/lib/commerce";
import { read } from "./browser";

/** 견본의 장바구니와 찜을 남기는 자리. 화면 쪽은 `services/app/state/shop.ts` 가 쓴다. */
export const SAMPLE_KEY = "lowkey:sample:1";
export const SHIPPING_FEE = 3000;
export const FREE_SHIPPING_FROM = 50000;
export const shippingFor = (subtotal: number) =>
  subtotal > 0 && subtotal < FREE_SHIPPING_FROM ? SHIPPING_FEE : 0;

export const sampleLines = () =>
  read<{ bag?: CartView["items"] }>(SAMPLE_KEY, {}).bag ?? [];
