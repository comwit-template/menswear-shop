import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
// Keep links inside this shop; reject protocol-relative and script URLs.
export const storefrontHref = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => /^\/(?!\/)/.test(value) && !/[\\\u0000-\u0020]/.test(value),
    "쇼핑몰 내부 주소를 입력해주세요.",
  );
export const storefrontSchema = z.object({
  banners: z
    .array(
      z.object({
        image: imageSchema,
        alt: z.string().trim().min(1).max(160),
        href: storefrontHref,
        enabled: z.boolean(),
        /** 사진 위에 얹는 문구. 제목을 비우면 사진만 나온다(글자가 들어간 사진). */
        eyebrow: z.string().trim().max(40).optional(),
        title: z.string().trim().max(40).optional(),
        text: z.string().trim().max(80).optional(),
        action: z.string().trim().max(20).optional(),
      }),
    )
    .max(12)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
      }),
    )
    .max(8)
    .default([]),
  /** 코디북. 상품 상세의 "함께 입기"도 여기서 찾는다. */
  looks: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(40),
        image: imageSchema,
        productIds: z.array(entityId).max(8),
      }),
    )
    .max(24)
    .default([]),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type StorefrontView = {
  name: string;
  banners: StorefrontInput["banners"];
  collections: { title: string; products: ProductView[] }[];
  looks: { title: string; image: ImageAsset; products: ProductView[] }[];
  categories: CategoryView[];
};
export const emptyStorefront = (): StorefrontInput => ({
  banners: [],
  collections: [],
  looks: [],
});
