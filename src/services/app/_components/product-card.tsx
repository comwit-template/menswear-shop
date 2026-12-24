"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { shopText as t } from "@/lib/ui-text";
import { lengths, suggested, useShop } from "@/services/app/state/shop";
import type { ProductView } from "@/lib/commerce";

export function SaveButton({ id }: { id: string }) {
  const { likes, toggle } = useShop();
  const liked = likes.includes(id);
  return (
    <Button
      variant="plain"
      size="none"
      className="lk-save"
      aria-pressed={liked}
      aria-label={liked ? t.unlike : t.like}
      onClick={() => toggle(id)}
    >
      <Heart fill={liked ? "currentColor" : "none"} />
    </Button>
  );
}

/** 정식 상세 주소로 가는 평범한 링크. 상세는 이 항목을 목록 캐시에서 찾아 바로 그린다(state.ai.md → Detail seed). */
export function ProductCard({
  product,
  order,
}: {
  product: ProductView;
  /** 진열 순서를 사진 위에 적는다. */
  order?: number;
}) {
  const { height } = useShop();
  const image = product.images[0];
  const options = lengths(product);
  const colors = product.detail.colors;
  const soldOut = !product.skus.some((sku) => sku.active && sku.available > 0);
  return (
    <article className="lk-card">
      <Link href={"/products/" + product.id}>
        <div>
          {image && (
            <img
              src={image.thumb ?? image.url}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          )}
          {order && <b>{String(order).padStart(2, "0")}</b>}
          {soldOut && <em>품절</em>}
        </div>
        <h3>{product.name}</h3>
        <strong>{product.priceLabel}</strong>
        {options.length > 1 && (
          <small>
            {height
              ? `${height}cm 추천 · ${suggested(product, height)}`
              : `${options.length}가지 기장`}
          </small>
        )}
        {colors.length > 1 && (
          <span className="lk-dots" aria-label={`색상 ${colors.length}가지`}>
            {colors.map((color) => (
              <i key={color.name} style={{ background: color.hex }} />
            ))}
          </span>
        )}
      </Link>
      <SaveButton id={product.id} />
    </article>
  );
}

export function ProductGrid({
  products,
  ordered,
  busy,
}: {
  products: ProductView[];
  ordered?: boolean;
  busy?: boolean;
}) {
  return (
    <ul className="lk-grid" aria-busy={busy}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            order={ordered ? index + 1 : undefined}
          />
        </li>
      ))}
    </ul>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductGridBones({ count = 8 }: { count?: number }) {
  return (
    <ul className="lk-grid" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} aria-hidden>
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="mt-3 h-5 w-3/4" />
          <Skeleton className="mt-1 h-5 w-1/3" />
        </li>
      ))}
    </ul>
  );
}
