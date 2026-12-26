import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { detailImages, productSchema } from "@/lib/commerce";
import { sampleCatalog, sampleData } from "@/lib/sample-shop";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import {
  colorImage,
  heightRange,
  lengths,
  suggested,
} from "@/services/app/state/shop";

const { products, categories, home } = sampleData;

it("fills every category and links banners, collections and looks to real products", async () => {
  for (const category of categories) {
    const page = await sampleCatalog.findAll(
      { search: "", status: "", categoryId: category.id },
      { page: 1, limit: 20 },
    );
    expect(page.total, category.name).toBeGreaterThan(0);
  }
  const targets = [
    "/looks",
    "/products?edit=length",
    ...categories.map((category) => "/products?category=" + category.slug),
  ];
  for (const banner of home.banners) expect(targets).toContain(banner.href);
  if (home.banners.some((banner) => banner.href === "/products?edit=length"))
    expect(products.some((product) => lengths(product).length > 1)).toBe(true);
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
    expect(detail.scenes.length, product.name).toBeGreaterThan(0);
    expect(detail.facts.length, product.name).toBeGreaterThan(0);
    // 실측표의 사이즈가 고를 수 있는 사이즈와 같아야 한다.
    const sizes = new Set(skus.map((sku) => sku.options.at(-1)!.value));
    expect(detail.sizes.rows.map((row) => row[0])).toEqual([...sizes]);
    for (const row of detail.sizes.rows)
      expect(row).toHaveLength(detail.sizes.columns.length);
    const colors = new Set(skus.map((sku) => sku.options[0].value));
    expect(detail.colors.map((color) => color.name)).toEqual([...colors]);
    expect(Boolean(detail.heights)).toBe(lengths(product).length === 3);
  }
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
  expect([158, 162, 163, 168, 169, 180].map(heightRange)).toEqual([
    0, 0, 1, 1, 2, 2,
  ]);
  // 기장이 있는 상품을 모두 바꿔도 규칙은 그대로 본다.
  const options = ["숏 90cm", "기본 94cm", "롱 98cm"];
  const [sku] = products[0].skus;
  const trousers = {
    ...products[0],
    skus: options.map((value) => ({
      ...sku,
      options: [{ name: "기장", value }],
    })),
  };
  expect(lengths(trousers)).toEqual(options);
  expect(suggested(trousers, 160)).toBe("숏 90cm");
  expect(suggested(trousers, 172)).toBe("롱 98cm");
  for (const product of products) {
    const color = product.detail.colors.at(-1);
    if (color?.image)
      expect(colorImage(product, color.name)?.url).toBe(color.image);
    expect(colorImage(product, undefined)).toBe(product.images[0]);
  }
});

it("searches names and categories regardless of spaces", async () => {
  const find = async (search: string) =>
    (
      await sampleCatalog.findAll(
        { search, status: "" },
        { page: 1, limit: 50 },
      )
    ).items.map((item) => item.id);
  const [first] = products;
  const category = categories.find((item) => item.id === first.categoryId)!;
  expect(await find([...first.name.replaceAll(" ", "")].join(" "))).toContain(
    first.id,
  );
  expect(await find(category.name)).toContain(first.id);
  expect(await find("없는 상품 이름")).toEqual([]);
});

it("shows the same setup message in the admin guide, README and AGENTS", () => {
  for (const file of ["README.md", "AGENTS.md"]) {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    const text = readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, "");
    expect(text, file).toContain(SETUP_PROMPT);
  }
  // 작업 화면의 입력칸에 그대로 들어간다. 채울 빈칸이 줄마다 하나씩 있어야 한다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
  const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":"));
  expect(blanks.length).toBeGreaterThanOrEqual(5);
  expect(blanks.length).toBeLessThanOrEqual(8);
});
