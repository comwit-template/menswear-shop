"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ProductView } from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";

/** 옷만 나온 정사각형 사진. 없으면 첫 사진. */
export const cutout = (product: ProductView) =>
  product.images.find((image) => image.width === image.height) ??
  product.images[0];

export function LookArticle({
  look,
  hideId,
}: {
  look: StorefrontView["looks"][number];
  /** 지금 보고 있는 상품은 목록에서 뺀다. */
  hideId?: string;
}) {
  return (
    <article className="lk-look">
      <img
        src={look.image.url}
        width={look.image.width}
        height={look.image.height}
        alt={look.title + " 코디"}
        loading="lazy"
        data-wide={look.image.width > look.image.height * 2 || undefined}
      />
      <div>
        <h2>{look.title}</h2>
        {look.products
          .filter((product) => product.id !== hideId)
          .map((product) => {
            const image = cutout(product);
            return (
              <Link key={product.id} href={"/products/" + product.id}>
                {image && (
                  <img
                    src={image.thumb ?? image.url}
                    width={image.width}
                    height={image.height}
                    alt=""
                    loading="lazy"
                  />
                )}
                <span>
                  {product.name}
                  <b>{product.priceLabel}</b>
                </span>
                <ChevronRight />
              </Link>
            );
          })}
      </div>
    </article>
  );
}
