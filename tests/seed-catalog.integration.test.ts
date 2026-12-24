import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { v7 as uuid } from "uuid";
import type { Database } from "@/server/db";
import * as schema from "@/server/db/schema";
import { sampleData } from "@/lib/sample-shop";
import type { ProductView } from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";

const context = vi.hoisted(() => ({ db: null as Database | null }));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));
vi.mock("@/server/config", async () => ({
  config: {
    SHOP_NAME: (await import("@/lib/shop-info")).brandName,
    COMWIT_STORAGE_PUBLIC_BASE_URL: "https://assets.invalid",
  },
}));
vi.mock("@/lib/utils", () => ({ createAction: (fn: unknown) => fn }));
vi.mock("@/server/commerce", async () => ({
  ...(await import("@/server/commerce/presenters")),
  commerceAction: (work: () => unknown) => work(),
}));
import { samplePhotos, seedCatalog } from "../scripts/seed/catalog";
import { catalogRepository, storefrontRepository } from "@/server/repository";
import { presentProduct } from "@/server/commerce/presenters";
import { find } from "@/services/app/api/storefront/actions/find";

let dir: string;
let client: Client;
beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), "shop-seed-test-"));
  client = createClient({ url: `file:${join(dir, "db.sqlite")}` });
  context.db = drizzle(client, { schema }) as unknown as Database;
  await migrate(context.db, { migrationsFolder: "./migrations" });
});
afterEach(() => {
  client.close();
  rmSync(dir, { recursive: true, force: true });
});

/** 업로드를 마친 상태: media_assets 가 ready 여야 저장 검증을 통과한다. */
async function uploaded() {
  const urls = Object.entries(samplePhotos());
  const photos = Object.fromEntries(
    urls.map(([url, file]) => {
      expect(existsSync(file), file).toBe(true);
      const key = "products" + url.replace("/lowkey", "");
      return [
        url,
        { url: "https://assets.invalid/" + key, width: 1120, height: 1400 },
      ];
    }),
  );
  const now = new Date();
  await context.db!.insert(schema.mediaAssets).values(
    Object.values(photos).map((image) => ({
      id: uuid(),
      storageKey: image.url.replace("https://assets.invalid/", ""),
      status: "ready" as const,
      image: JSON.stringify(image),
      ownerId: "sample-seed",
      createdAt: now,
      updatedAt: now,
    })),
  );
  return photos;
}
/** 저장소로 옮기면 주소와 크기가 바뀌므로 파일 이름만 비교한다. */
const file = (url: string | undefined) => url?.split("/").at(-1);
/** 손님이 보는 내용. id 는 DB 가 새로 매긴다. */
const shown = (product: ProductView) => ({
  slug: product.slug,
  name: product.name,
  description: product.description,
  price: product.priceLabel,
  images: product.images.map((image) => file(image.url)),
  skus: product.skus
    .map(({ code, optionLabel, price, available }) =>
      [code, optionLabel, price, available].join("|"),
    )
    .sort(),
  detail: {
    ...product.detail,
    colors: product.detail.colors.map((color) => ({
      ...color,
      image: file(color.image),
    })),
    scenes: product.detail.scenes.map((scene) => ({
      ...scene,
      image: file(scene.image.url),
    })),
    heights: file(product.detail.heights?.image.url),
  },
});
const shownHome = (home: StorefrontView) => ({
  name: home.name,
  categories: home.categories.map(({ slug, name }) => [slug, name]),
  banners: home.banners.map((banner) => ({
    ...banner,
    image: file(banner.image.url),
  })),
  collections: home.collections.map(({ title, products }) => [
    title,
    products.map((product) => product.slug),
  ]),
  looks: home.looks.map(({ title, image, products }) => [
    title,
    file(image.url),
    products.map((product) => product.slug),
  ]),
});
async function publicProducts() {
  const page = await catalogRepository.findAll(
    { search: "", status: "" },
    { page: 1, limit: 100 },
    true,
  );
  return page.items.map(presentProduct);
}

it("moves every product, detail page, option, stock, banner and look into the database", async () => {
  const photos = await uploaded();
  expect(await seedCatalog(photos)).toEqual({
    added: sampleData.products.length,
    homeKept: false,
  });
  expect((await publicProducts()).map(shown)).toEqual(
    sampleData.products.map(shown),
  );
  expect(shownHome(await find())).toEqual(shownHome(sampleData.home));
});

it("keeps the owner's edits, stock and home when it runs again", async () => {
  const photos = await uploaded();
  await seedCatalog(photos);
  const { slug } = sampleData.products[0];
  const denim = async () =>
    (await publicProducts()).find((product) => product.slug === slug)!;
  const before = await denim();
  await catalogRepository.save(
    {
      ...before,
      name: "우리 가게 데님",
      detail: { ...before.detail, notice: "주인이 고친 안내" },
      skus: before.skus.map(({ id, code, options, price, active }) => ({
        id,
        code,
        options,
        price,
        active,
      })),
    },
    "owner",
  );
  const sold = before.skus.find((sku) => sku.onHand > 0)!;
  await catalogRepository.adjustStock(
    { skuId: sold.id, quantity: -3, reason: "실사", requestKey: "owner-count" },
    "owner",
  );
  const home = JSON.parse((await storefrontRepository.find())!);
  await storefrontRepository.save({ ...home, looks: [] });

  expect(await seedCatalog(photos)).toEqual({ added: 0, homeKept: true });
  const after = await denim();
  expect(after.name).toBe("우리 가게 데님");
  expect(after.detail.notice).toBe("주인이 고친 안내");
  expect(after.skus.find((sku) => sku.id === sold.id)?.onHand).toBe(
    sold.onHand - 3,
  );
  expect((await find()).looks).toEqual([]);
});

it("fills only what is missing after an interrupted run", async () => {
  const photos = await uploaded();
  const { name, slug } = sampleData.categories[0];
  await catalogRepository.saveCategory({ name, slug }, "sample-seed");
  const save = vi.spyOn(storefrontRepository, "save");
  save.mockRejectedValueOnce(new Error("offline"));
  await expect(seedCatalog(photos)).rejects.toThrow("offline");
  expect(await seedCatalog(photos)).toEqual({ added: 0, homeKept: false });
  expect((await publicProducts()).map(shown)).toEqual(
    sampleData.products.map(shown),
  );
});
