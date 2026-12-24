import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { detailImages, productSchema } from "@/lib/commerce";
import { sampleCatalog, sampleData } from "@/lib/sample-shop";
import {
  colorImage,
  heightRange,
  lengths,
  suggested,
} from "@/services/app/state/shop";

const { products, categories, home } = sampleData;

it("fills every category and links banners, collections and looks to real products", async () => {
  expect(products).toHaveLength(20);
  for (const category of categories) {
    const page = await sampleCatalog.findAll(
      { search: "", status: "", categoryId: category.id },
      { page: 1, limit: 20 },
    );
    expect(page.total, category.name).toBeGreaterThanOrEqual(2);
  }
  const targets = [
    "/looks",
    ...categories.map((category) => "/products?category=" + category.slug),
  ];
  for (const banner of home.banners) expect(targets).toContain(banner.href);
  // 상세마다 코디 제안이 나오려면 모든 상품이 한 코디에는 들어가야 한다.
  const worn = new Set(home.looks.flatMap((look) => look.products));
  for (const product of products) expect(worn, product.name).toContain(product);
});

it("completes every detail page with photos, measurements, facts and stock", () => {
  for (const product of products) {
    const { detail, skus, images } = product;
    const files = [...images, ...detailImages(detail)].flatMap((image) => [
      image.url,
      ...(image.thumb ? [image.thumb] : []),
    ]);
    for (const url of files) expect(existsSync("public" + url), url).toBe(true);
    expect(detail.scenes.length).toBeGreaterThanOrEqual(2);
    expect(detail.facts.length).toBeGreaterThanOrEqual(3);
    // 실측표의 사이즈가 고를 수 있는 사이즈와 같아야 한다.
    const sizes = new Set(skus.map((sku) => sku.options.at(-1)!.value));
    expect(detail.sizes.rows.map((row) => row[0])).toEqual([...sizes]);
    for (const row of detail.sizes.rows)
      expect(row).toHaveLength(detail.sizes.columns.length);
    const colors = new Set(skus.map((sku) => sku.options[0].value));
    expect(detail.colors.map((color) => color.name)).toEqual([...colors]);
    expect(skus.some((sku) => sku.available > 0)).toBe(true);
    expect(Boolean(detail.heights)).toBe(lengths(product).length === 3);
  }
  expect(products.filter((item) => lengths(item).length === 3)).toHaveLength(5);
  const codes = products.flatMap((item) => item.skus.map((sku) => sku.code));
  expect(new Set(codes).size).toBe(codes.length);
});

it("stays inside the limits the administrator form enforces", () => {
  const absolute = (value: unknown) =>
    JSON.parse(
      JSON.stringify(value).replaceAll('"/lowkey/', '"https://a.invalid/'),
    );
  for (const product of products)
    expect(() =>
      productSchema.parse(
        absolute({
          ...product,
          id: undefined,
          categoryId: null,
          skus: product.skus.map(({ id: _id, ...sku }) => sku),
        }),
      ),
    ).not.toThrow();
});

it("suggests a length by height and shows the photo of the chosen colour", () => {
  const denim = products.find((item) => item.id === "wide-denim")!;
  expect([158, 162, 163, 168, 169, 180].map(heightRange)).toEqual([
    0, 0, 1, 1, 2, 2,
  ]);
  expect(suggested(denim, 160)).toBe("숏 90cm");
  expect(suggested(denim, 172)).toBe("롱 98cm");
  const slacks = products.find((item) => item.id === "tuck-slacks")!;
  expect(colorImage(slacks, "그레이")?.url).toBe(
    "/lowkey/tuck-slacks-gray.webp",
  );
  expect(colorImage(slacks, undefined)).toBe(slacks.images[0]);
});

it("searches names and categories regardless of spaces", async () => {
  const find = async (search: string) =>
    (
      await sampleCatalog.findAll(
        { search, status: "" },
        { page: 1, limit: 50 },
      )
    ).items.map((item) => item.id);
  expect(await find("하프 코트")).toEqual(["wool-short-coat"]);
  expect(await find("데님")).toEqual(["wide-denim", "black-denim"]);
  expect(await find("없는 옷")).toEqual([]);
});
