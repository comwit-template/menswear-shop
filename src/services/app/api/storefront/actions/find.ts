"use server";
import { createAction } from "@/lib/utils";
import {
  storefrontRepository,
  catalogRepository,
  CommerceError,
} from "@/server/repository";
import {
  storefrontSchema,
  emptyStorefront,
  type StorefrontView,
} from "@/lib/storefront";
import { commerceAction, presentProduct } from "@/server/commerce";
import { config } from "@/server/config";
/** 지웠거나 판매를 멈춘 상품은 null. */
async function findPublic(id: string) {
  try {
    return presentProduct(await catalogRepository.findById(id, true));
  } catch (error) {
    if (error instanceof CommerceError && error.code === "NOT_FOUND")
      return null;
    throw error;
  }
}
async function _find(): Promise<StorefrontView> {
  return commerceAction(async () => {
    const raw = await storefrontRepository.find();
    const content = raw
      ? storefrontSchema.parse(JSON.parse(raw))
      : emptyStorefront();
    const ids = [...content.collections, ...content.looks].flatMap(
      (section) => section.productIds,
    );
    const products = new Map(
      await Promise.all(
        [...new Set(ids)].map(
          async (id) => [id, await findPublic(id)] as const,
        ),
      ),
    );
    const pick = (productIds: string[]) =>
      [...new Set(productIds)].flatMap((id) => products.get(id) ?? []);
    return {
      name: config.SHOP_NAME,
      banners: content.banners.filter((banner) => banner.enabled),
      collections: content.collections
        .map(({ title, productIds }) => ({ title, products: pick(productIds) }))
        .filter((section) => section.products.length > 0),
      looks: content.looks
        .map(({ title, image, productIds }) => ({
          title,
          image,
          products: pick(productIds),
        }))
        .filter((look) => look.products.length > 0),
      categories: await catalogRepository.findCategories(),
    };
  });
}
export const find = createAction(_find);
