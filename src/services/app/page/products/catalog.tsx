"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useLayoutEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Recover } from "@/lib/components/recover";
import { Input } from "@/lib/components/ui/input";
import { shopText as t, storefrontText as text } from "@/lib/ui-text";
import { LoadFailed } from "@/services/app/_components/load-failed";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";
import { LengthList, PickList, ProductList } from "./product-list";
import { ProductListSkeleton } from "./skeleton";

export function Catalog({ params }: { params: URLSearchParams }) {
  const router = useRouter();
  const categories = useCatalog((s) => s.categories.suspend());
  const slug = params.get("category") ?? "";
  const selected = categories.data.find((category) => category.slug === slug);
  const search = (params.get("search") ?? "").trim().slice(0, 120);
  const edit = params.get("edit") ?? "";

  // 좁은 화면에서 뒤쪽 카테고리를 골라도 선택한 칩이 보이게 칩 줄만 옆으로 민다.
  const chips = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const row = chips.current;
    const chip = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !chip) return;
    const offset =
      chip.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollLeft += offset - (row.clientWidth - chip.clientWidth) / 2;
  }, [slug, edit]);

  function hrefFor(key: "category" | "search", value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    next.delete("edit");
    return next.size ? "/products?" + next.toString() : "/products";
  }
  function title() {
    if (search) return `“${search}” 검색 결과`;
    if (selected) return selected.name;
    if (edit in t.edits) return t.edits[edit as keyof typeof t.edits];
    return text.allProducts;
  }

  if (categories.isError)
    return (
      <p role="alert" className="lk-empty">
        {categories.error}
      </p>
    );

  return (
    <>
      <div className="lk-section">
        <h1>{title()}</h1>
        <HeightPicker />
      </div>
      <form
        className="lk-search"
        key={"search:" + search}
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get("search");
          router.push(hrefFor("search", String(value ?? "").trim()));
        }}
      >
        <Input
          bare
          name="search"
          defaultValue={search}
          maxLength={120}
          aria-label={text.searchProducts}
          placeholder={t.placeholder}
        />
        <Button variant="plain" size="none" type="submit" aria-label={t.search}>
          <Search />
        </Button>
      </form>
      <nav className="lk-filter" aria-label={text.categories}>
        <div ref={chips}>
          <Link
            href={hrefFor("category", "")}
            aria-current={!slug && !edit ? "page" : undefined}
          >
            {text.allCategories}
          </Link>
          {categories.data.map((category) => (
            <Link
              key={category.id}
              href={hrefFor("category", category.slug)}
              aria-current={category.slug === slug ? "page" : undefined}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>
      {slug && !selected ? (
        <p className="lk-empty">{text.empty}</p>
      ) : (
        <Suspense
          key={"list:" + params.toString()}
          fallback={<ProductListSkeleton />}
        >
          {edit === "pick" ? (
            <Recover fallback={<LoadFailed text="상품을 불러오지 못했어요." />}>
              <PickList />
            </Recover>
          ) : edit === "length" ? (
            <LengthList />
          ) : (
            <ProductList
              params={params}
              search={search}
              categoryId={selected?.id}
            />
          )}
        </Suspense>
      )}
    </>
  );
}
