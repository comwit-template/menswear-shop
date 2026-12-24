import { brandName, shopInfo } from "@/lib/shop-info";

// Shared by manifest, metadata and install banner.
export const PWA_CONFIG = {
  name: brandName,
  shortName: brandName,
  description: shopInfo.description,
  startUrl: "/",
  backgroundColor: "#ffffff",
  themeColor: "#ffffff",
} as const;
