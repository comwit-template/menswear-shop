import "server-only";
import { detailImages } from "../../src/lib/commerce";
import type { ImageAsset } from "../../src/lib/image";
import { sampleData } from "../../src/lib/sample-shop";
import { sampleContent } from "../../src/lib/sample-shop/content-items";
import { homeSection } from "../../src/lib/storefront";
import {
  catalogRepository,
  storefrontRepository,
} from "../../src/server/repository";
import { contentImages, seedContent } from "./content";

export const SEED_OWNER = "sample-seed";
const EVERYTHING = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

/** 견본 상점이 쓰는 사진 파일. 키는 `/lowkey/wide-denim-look.webp` 같은 화면 주소다. */
export function samplePhotos(): Record<string, string> {
  const { products, home } = sampleData;
  const urls = [
    ...products.flatMap(({ images, detail }) => [
      ...images,
      ...detailImages(detail),
    ]),
    ...home.banners.map((banner) => banner.image),
    ...home.looks.map((look) => look.image),
    ...contentImages(),
  ].map((image) => image.url);
  return Object.fromEntries(urls.map((url) => [url, "public" + url]));
}

/**
 * 견본 상품·상세페이지·카테고리·홈·코디북과 이벤트·쿠폰·매거진·공지를 DB 로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 이미 관리자가 고친 상품과 저장한 홈은 덮지 않는다.
 */
export async function seedCatalog(photos: Record<string, ImageAsset>) {
  const { categories, products, home } = sampleData;
  const uploaded = (image: ImageAsset) => photos[image.url];
  const categoryIds = new Map(
    (await catalogRepository.findCategories()).map((c) => [c.slug, c.id]),
  );
  for (const { slug, name } of categories)
    if (!categoryIds.has(slug))
      categoryIds.set(
        slug,
        await catalogRepository.saveCategory({ slug, name }, SEED_OWNER),
      );

  const productIds = new Map<string, string>();
  for (let page = 1; ; page++) {
    const saved = await catalogRepository.findAll(EVERYTHING.filter, {
      ...EVERYTHING.pageable,
      page,
    });
    for (const product of saved.items) productIds.set(product.slug, product.id);
    if (page >= saved.totalPages) break;
  }
  let added = 0;
  // 목록은 최근 등록순이므로 뒤에서부터 넣어 견본과 같은 순서로 보이게 한다.
  for (const product of products.toReversed()) {
    if (!productIds.has(product.slug)) {
      const { detail } = product;
      const id = await catalogRepository.save(
        {
          name: product.name,
          slug: product.slug,
          description: product.description,
          categoryId: categoryIds.get(product.categoryId ?? "") ?? null,
          status: "active",
          images: product.images.map(uploaded),
          detail: {
            ...detail,
            colors: detail.colors.map((color) => ({
              ...color,
              ...(color.image ? { image: photos[color.image].url } : {}),
            })),
            scenes: detail.scenes.map((scene) => ({
              ...scene,
              image: uploaded(scene.image),
            })),
            heights: detail.heights && {
              image: uploaded(detail.heights.image),
            },
          },
          skus: product.skus.map(({ code, options, price }) => ({
            code,
            options,
            price,
            active: true,
          })),
        },
        SEED_OWNER,
      );
      productIds.set(product.slug, id);
      added += 1;
    }
    const { skus } = await catalogRepository.findById(
      productIds.get(product.slug)!,
    );
    for (const sku of skus) {
      const sample = product.skus.find((item) => item.code === sku.code);
      // 요청키가 같아 두 번 실행해도 재고가 두 배가 되지 않는다. 품절 견본은 재고를 넣지 않는다.
      if (sample?.onHand)
        await catalogRepository.adjustStock(
          {
            skuId: sku.id,
            quantity: sample.onHand,
            reason: "견본 재고",
            requestKey: `sample-${sku.id}`,
          },
          SEED_OWNER,
        );
    }
  }

  const homeKept = Boolean(await storefrontRepository.find());
  const idsOf = (items: { slug: string }[]) =>
    items.flatMap((item) => productIds.get(item.slug) ?? []);
  if (!homeKept)
    await storefrontRepository.save({
      banners: home.banners.map((banner) => ({
        ...banner,
        image: uploaded(banner.image),
      })),
      announcements: sampleContent().announcements,
      sections: [
        ...home.sections.map((section) =>
          section.type === "products"
            ? homeSection("products", {
                title: section.title,
                source: section.source,
                productIds: idsOf(section.products),
                limit: 24,
              })
            : homeSection(section.type),
        ),
        // 산 손님의 리뷰를 대표로 걸면 그때부터 나온다.
        homeSection("reviews"),
      ],
      looks: home.looks.map(({ title, image, products }) => ({
        title,
        image: uploaded(image),
        productIds: idsOf(products),
      })),
    });
  const contentAdded = await seedContent(photos, productIds, SEED_OWNER);
  return { added, homeKept, contentAdded };
}
