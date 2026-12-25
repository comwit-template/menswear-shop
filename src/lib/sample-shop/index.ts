import {
  formatMoney,
  formatOptions,
  type CategoryView,
  type ProductView,
} from "@/lib/commerce";
import { brandName } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  sampleContentApis,
  sampleCoupons,
  sampleHomeContent,
  sampleNotices,
  sampleReviews,
} from "./content";
import { banners, collections, groups, items, looks } from "./items";

export { sampleCoupons, sampleNotices, sampleReviews };

const photo = (name: string, width: number, height: number) => ({
  url: `/lowkey/${name}.webp`,
  width,
  height,
});
/** 착장 사진은 목록에서 쓰는 작은 파일(`-s`)이 함께 있다. */
const worn = (name: string) => ({
  ...photo(name, 1120, 1400),
  thumb: `/lowkey/${name}-s.webp`,
});

const categories: CategoryView[] = groups.map(({ id, name }) => ({
  id,
  slug: id,
  name,
}));

const products: ProductView[] = items.map((item) => {
  const looks = item.colors.map((color) =>
    worn(`${item.id}-${color.file ?? "look"}`),
  );
  const skus = item.colors.flatMap((color, c) =>
    (item.lengths ?? [""]).flatMap((length, l) =>
      item.sizes.map((size, s) => {
        const options = [
          { name: "색상", value: color.name },
          ...(length ? [{ name: "기장", value: length }] : []),
          { name: "사이즈", value: size },
        ];
        const empty = item.soldOut?.includes(
          options.map((option) => option.value).join(" "),
        );
        // 견본 재고. 가운데 사이즈를 조금 더 넉넉하게 둔다.
        const stock = empty ? 0 : s === 1 ? 15 : 8;
        return {
          id: `${item.id}-${c}-${l}-${size}`,
          code: `${item.id}-${c}-${l}-${size}`,
          options,
          optionLabel: formatOptions(options),
          price: item.price,
          priceLabel: formatMoney(item.price),
          onHand: stock,
          reserved: 0,
          available: stock,
          active: true,
        };
      }),
    ),
  );
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.text,
    categoryId: item.group,
    status: "active",
    statusLabel: "판매 중",
    images: [...looks, photo(`${item.id}-cut`, 1000, 1000)],
    detail: {
      facts: item.facts.map(([name, value]) => ({ name, value })),
      colors: item.colors.map(({ name, hex }, index) => ({
        name,
        hex,
        image: looks[index].url,
      })),
      scenes: [
        {
          image: worn(`${item.id}-fit`),
          title: item.fit[0],
          text: item.fit[1],
        },
        {
          image: worn(`${item.id}-detail`),
          title: item.detail[0],
          text: item.detail[1],
        },
      ],
      heights: item.lengths
        ? { image: photo(`${item.id}-height`, 1500, 1000) }
        : null,
      sizes: {
        columns: [...item.measures[0]],
        rows: item.measures.slice(1).map((row) => [...row]),
      },
      notice: "사진은 AI로 만든 착장 예시이고 가격과 치수는 견본이에요.",
    },
    skus,
    priceLabel: formatMoney(item.price),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));
const pick = (ids: readonly string[]) =>
  ids.flatMap((id) => productById.get(id) ?? []);
const wide = (file: string) =>
  file.startsWith("campaign")
    ? photo(file, 1983, 793)
    : photo(file, 1400, 1120);

/** 이벤트 기간과 띠 안내가 오늘에 맞게 나오도록 부를 때마다 만든다. */
const home = (): StorefrontView => {
  const { sections, ...content } = sampleHomeContent();
  return {
    name: brandName,
    categories,
    banners: banners.map(({ file, ...banner }) => ({
      ...banner,
      image: wide(file),
      enabled: true,
    })),
    sections: [
      { type: "banners" },
      { type: "categories" },
      ...collections.map(({ title, ids }) => ({
        type: "products" as const,
        source: "manual" as const,
        title,
        products: pick(ids),
      })),
      ...sections,
    ],
    looks: looks.map(({ title, file, ids }) => ({
      title,
      image: wide(file),
      products: pick(ids),
    })),
    ...content,
  };
};

/** 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = {
  products,
  categories,
  get home() {
    return home();
  },
};

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home()),
};
export const { events: sampleEvents, articles: sampleArticles } =
  sampleContentApis(productById);

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter((product) => {
      if (filter.categoryId && product.categoryId !== filter.categoryId)
        return false;
      const category = categories.find((c) => c.id === product.categoryId);
      return compact([product.name, category?.name].join(" ")).includes(search);
    });
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
