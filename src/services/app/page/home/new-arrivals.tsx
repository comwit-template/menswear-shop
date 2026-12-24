"use client";

import { useCatalog } from "@/services/app/state/catalog";
import { storefrontText } from "@/lib/ui-text";
import { Collection } from "./collection";

// 관리자가 진열을 만들기 전 홈에 나오는 최신 상품 8개. 목록 화면과 인자가 달라 캐시 키도 따로다.
const NEW_ARRIVALS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 8 },
};

export function NewArrivals() {
  const catalog = useCatalog((state) => ({
    list: state.list.suspend(NEW_ARRIVALS),
  }));
  const list = catalog.list;

  if (list.isError)
    return <p className="mt-4 text-body text-destructive">{list.error}</p>;
  if (list.data.items.length === 0) return null;
  return (
    <Collection
      collection={{
        title: storefrontText.newArrivals,
        products: list.data.items,
      }}
      href="/products"
    />
  );
}
