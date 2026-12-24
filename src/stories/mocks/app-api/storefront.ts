import type { StorefrontAPI } from "@/services/app/api/storefront";
import { mockApi } from "../runtime";
export const storefront = {
  find: mockApi<StorefrontAPI["find"]>((db) => ({
    name: db.settings.name,
    banners: db.storefront.banners.filter((banner) => banner.enabled),
    categories: db.categories,
    collections: db.storefront.collections
      .map((section) => ({
        title: section.title,
        products: section.productIds.flatMap((id) =>
          db.products.filter(
            (product) => product.id === id && product.status === "active",
          ),
        ),
      }))
      .filter((section) => section.products.length > 0),
    looks: db.storefront.looks.map(({ title, image, productIds }) => ({
      title,
      image,
      products: db.products.filter(
        (item) => productIds.includes(item.id) && item.status === "active",
      ),
    })),
  })),
} satisfies StorefrontAPI;
