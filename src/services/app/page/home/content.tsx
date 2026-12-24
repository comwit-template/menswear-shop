"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { lengths } from "@/services/app/state/shop";
import { useCatalog } from "@/services/app/state/catalog";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { Campaign } from "./campaign";
import { CategoryNav } from "./category-nav";
import { Collection, LeadCollection } from "./collection";

export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const [lead, ...rest] = home.collections;
  // 코디북 배너는 첫 배너와 다른 사진을 쓴다.
  const look =
    home.looks.find(({ image }) => image.url === home.banners[1]?.image.url) ??
    home.looks[0];
  return (
    <main>
      <h1 className="sr-only">{home.name}</h1>
      {home.banners.length > 0 && <Campaign banners={home.banners} />}
      <div className="lk-wrap">
        {home.categories.length > 0 && (
          <CategoryNav categories={home.categories} />
        )}
        {lead ? (
          <LeadCollection
            collection={lead}
            href="/products?edit=pick"
            categories={home.categories}
          />
        ) : (
          newArrivals
        )}
        {look && (
          <Link href="/looks" className="lk-banner">
            <img
              src={look.image.url}
              width={look.image.width}
              height={look.image.height}
              loading="lazy"
              alt=""
            />
            <span>
              THE LOOKBOOK
              <small>
                코디북 보러가기 <ChevronRight size={18} />
              </small>
            </span>
          </Link>
        )}
        {rest.map((collection, index) => (
          <Collection
            key={collection.title + index}
            collection={collection}
            href={
              collection.products.every((item) => lengths(item).length > 1)
                ? "/products?edit=length"
                : "/products"
            }
          />
        ))}
        <ShopFooter />
      </div>
    </main>
  );
}
