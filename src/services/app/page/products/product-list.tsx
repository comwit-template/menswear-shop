"use client";

import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { shopText, storefrontText } from "@/lib/ui-text";
import { Pager } from "@/lib/components/ui/pager";
import { ProductGrid } from "@/services/app/_components/product-card";
import { lengths } from "@/services/app/state/shop";

// 이 목록이 받은 URL 조건을 사용한다. 상세로 전환하는 중에도 목록의 조건은 바뀌지 않는다.
export function ProductList({
  params,
  search,
  categoryId,
}: {
  params: URLSearchParams;
  search: string;
  categoryId: string | undefined;
}) {
  const raw = Number(params.get("page"));
  const page = Number.isInteger(raw) && raw > 0 && raw <= 100_000 ? raw : 1;
  const catalog = useCatalog((state) => ({
    list: state.list.suspend({
      filter: { search, status: "", categoryId },
      // 신상품은 최근 등록순 앞쪽만 보여 준다.
      pageable: { page, limit: params.get("edit") === "new" ? 8 : 20 },
    }),
    actions: state.actions,
  }));
  const list = catalog.list;

  if (list.isError)
    return (
      <p role="alert" className="lk-empty">
        {list.error}
      </p>
    );
  if (list.data.items.length === 0) return <NoProducts />;
  return (
    <>
      <ProductGrid products={list.data.items} busy={list.isFetching} />
      {params.get("edit") !== "new" && (
        <Pager
          className="mt-10"
          page={list.data.page}
          totalPages={list.data.totalPages}
          onChange={(next) =>
            catalog.actions.navigatePage(next, params.toString())
          }
        />
      )}
    </>
  );
}

/** 홈 맨 위 진열과 같은 상품. */
export function PickList() {
  const home = useCatalog((state) => state.home.suspend()).data;
  const lead = home?.sections.find((section) => section.type === "products");
  const products = lead?.products ?? [];
  return products.length ? (
    <ProductGrid products={products} ordered />
  ) : (
    <NoProducts />
  );
}

/** 기장을 고를 수 있는 상품. */
export function LengthList() {
  const list = useCatalog((state) =>
    state.list.suspend({
      filter: { search: "", status: "" },
      pageable: { page: 1, limit: 100 },
    }),
  );
  const products = list.data.items.filter((item) => lengths(item).length > 1);
  return products.length ? <ProductGrid products={products} /> : <NoProducts />;
}

function NoProducts() {
  return (
    <div className="lk-empty">
      <p>{storefrontText.empty}</p>
      <Link className="lk-outline" href="/products">
        {shopText.shop}
      </Link>
    </div>
  );
}
