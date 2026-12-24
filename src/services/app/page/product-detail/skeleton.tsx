"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/**
 * 상세 라우트 `products/[id]` 의 Suspense fallback. 갤러리 비율과 2단 구성을 실제 화면과 맞춰
 * 내용이 들어올 때 레이아웃이 흔들리지 않는다. state·캐시를 읽지 않는 순수 UI(page.ai.md).
 */
export function ProductDetailSkeleton() {
  return (
    <main aria-busy="true" className="lk-detail lk-wrap">
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="space-y-4 pt-3">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </main>
  );
}
