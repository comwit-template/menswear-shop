"use client";

import { ProductGridBones } from "@/services/app/_components/product-card";

/** 목록 Suspense 경계의 fallback. 목록과 같은 격자·카드 크기로 그려 상품이 들어와도 화면이 밀리지 않는다. */
export function ProductListSkeleton() {
  return <ProductGridBones />;
}
