import { brandName, shopInfo } from "@/lib/shop-info";

/**
 * Shared site SEO configuration (single source of truth).
 *
 * The name and description come from `src/lib/shop-info.ts`.
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: brandName,
  /** Default title. */
  title: `${[shopInfo.name, shopInfo.englishName].filter(Boolean).join(" ")} | 내 키에 맞는 남성 데일리웨어`,
  /** Default description for search results and OG. */
  description: shopInfo.description,
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
