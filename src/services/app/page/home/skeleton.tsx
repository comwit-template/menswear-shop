"use client";

import { ProductGridBones } from "@/services/app/_components/product-card";

/** 홈 새 상품 섹션의 Suspense fallback. NewArrivals 와 같은 격자·카드 크기. 순수 UI. */
export function NewArrivalsSkeleton() {
  return <ProductGridBones />;
}

/** 배너가 오기 전 첫 화면. 배너와 같은 높이를 잡아 둔다. */
export function HomeSkeleton() {
  return (
    <div role="status" aria-label="불러오는 중">
      <div className="lk-campaign" />
      <div className="lk-wrap pt-12">
        <ProductGridBones />
      </div>
    </div>
  );
}
