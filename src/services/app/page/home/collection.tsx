"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";
import type { CategoryView, ProductView } from "@/lib/commerce";
import { ProductGrid } from "@/services/app/_components/product-card";
import { HeightPicker } from "@/services/app/_components/shop-tools";

type Props = {
  collection: { title: string; products: ProductView[] };
  href: string;
};

export function Collection({ collection, href }: Props) {
  return (
    <section className="lk-best">
      <Heading title={collection.title} href={href} />
      <div className="mt-6">
        <ProductGrid products={collection.products} />
      </div>
    </section>
  );
}

/** 홈 맨 위 진열. 카테고리로 좁혀 보고 내 키도 여기서 정한다. */
export function LeadCollection({
  collection,
  href,
  categories,
}: Props & { categories: CategoryView[] }) {
  const [selected, setSelected] = useState("");
  const shown = categories.filter((category) =>
    collection.products.some((product) => product.categoryId === category.id),
  );
  const products = collection.products.filter(
    (product) => !selected || product.categoryId === selected,
  );
  return (
    <section className="lk-best">
      <Heading title={collection.title} href={href} />
      <div className="lk-filter">
        <div>
          {[{ id: "", name: t.all }, ...shown].map((category) => (
            <Button
              key={category.id}
              variant="plain"
              size="none"
              aria-pressed={category.id === selected}
              onClick={() => setSelected(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>
        <HeightPicker />
      </div>
      <ProductGrid products={products} ordered={!selected} />
    </section>
  );
}

export function Heading({ title, href }: { title: string; href?: string }) {
  return (
    <div className="lk-section">
      <h2>{title}</h2>
      {href && (
        <Link href={href}>
          {t.viewAll}
          <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}
