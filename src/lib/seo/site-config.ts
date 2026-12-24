/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "LOWKEY",
  /** Default title. */
  title: "로우키 LOWKEY | 내 키에 맞는 남성 데일리웨어",
  /** Default description for search results and OG. */
  description:
    "160–170cm 남성을 위한 로우키. 숏·기본·롱 기장의 데님과 슬랙스, 짧은 아우터부터 코디북까지 내 키에 맞춰 골라보세요.",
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
