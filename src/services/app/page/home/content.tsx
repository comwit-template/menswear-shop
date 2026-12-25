"use client";
import Link from "next/link";
import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import type { SectionView, StorefrontView } from "@/lib/storefront";
import { storefrontText } from "@/lib/ui-text";
import { lengths } from "@/services/app/state/shop";
import { useCatalog } from "@/services/app/state/catalog";
import { ReviewCards } from "@/services/app/_components/review-cards";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import {
  ArticleCards,
  EventCards,
} from "@/services/app/_components/story-cards";
import { Campaign } from "./campaign";
import { CategoryNav } from "./category-nav";
import { Collection, Heading, LeadCollection } from "./collection";

type Products = Extract<SectionView, { type: "products" }>;

/** 관리자가 정한 순서대로 그린다. 켜져 있고 내용이 있는 구역만 온다. */
export function HomeContent() {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const firstProducts = home.sections.findIndex(
    (section) => section.type === "products",
  );
  return (
    <main>
      <h1 className="sr-only">{home.name}</h1>
      {home.sections.map((section, index) => (
        <Fragment key={index}>
          {section.type === "banners" ? (
            <Campaign banners={home.banners} />
          ) : (
            <div className="lk-wrap">
              <Section
                section={section}
                home={home}
                lead={index === firstProducts}
              />
            </div>
          )}
          {/* 코디북 배너는 첫 상품 진열 바로 아래에 둔다. */}
          {index === firstProducts && <LookbookBanner home={home} />}
        </Fragment>
      ))}
      {firstProducts < 0 && <LookbookBanner home={home} />}
      <div className="lk-wrap">
        <ShopFooter />
      </div>
    </main>
  );
}

function Section({
  section,
  home,
  lead,
}: {
  section: Exclude<SectionView, { type: "banners" }>;
  home: StorefrontView;
  lead: boolean;
}) {
  if (section.type === "categories")
    return <CategoryNav categories={home.categories} />;
  if (section.type === "products")
    return lead && section.source === "manual" ? (
      <LeadCollection
        collection={section}
        href="/products?edit=pick"
        categories={home.categories}
      />
    ) : (
      <Collection
        collection={{
          ...section,
          title: section.title || storefrontText.newArrivals,
        }}
        href={collectionHref(section)}
      />
    );
  if (section.type === "events")
    return (
      <section className="lk-best lk-more">
        <Heading title={section.title || "EVENT"} href="/events" />
        <EventCards events={section.events} />
      </section>
    );
  if (section.type === "articles")
    return (
      <section className="lk-best lk-more">
        <Heading title={section.title || "MAGAZINE"} href="/magazine" />
        <ArticleCards articles={section.articles} />
      </section>
    );
  return (
    <section className="lk-best lk-more">
      <Heading title={section.title || "REVIEW"} />
      <ReviewCards reviews={section.reviews} />
    </section>
  );
}

const collectionHref = ({ source, products }: Products) =>
  products.every((item) => lengths(item).length > 1)
    ? "/products?edit=length"
    : source === "new"
      ? "/products?edit=new"
      : "/products";

function LookbookBanner({ home }: { home: StorefrontView }) {
  // 첫 배너와 다른 사진을 쓴다.
  const look =
    home.looks.find(({ image }) => image.url === home.banners[1]?.image.url) ??
    home.looks[0];
  if (!look) return null;
  return (
    <div className="lk-wrap">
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
    </div>
  );
}
