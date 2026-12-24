"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

export function Campaign({ banners }: { banners: StorefrontView["banners"] }) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const count = banners.length;
  const current = Math.min(index, count - 1);
  const step = (offset: number) => setIndex((current + offset + count) % count);
  const banner = banners[current];
  return (
    <section
      className="lk-campaign"
      aria-label={text.banners}
      data-titled={banner.title ? true : undefined}
      onTouchStart={(event) => {
        start.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        const moved = event.changedTouches[0].clientX - start.current;
        if (count > 1 && Math.abs(moved) > 55) step(moved < 0 ? 1 : -1);
      }}
    >
      {banners.map((item, i) => (
        <img
          key={item.image.url + i}
          src={item.image.url}
          width={item.image.width}
          height={item.image.height}
          alt={item.alt}
          aria-hidden={i === current ? undefined : true}
          fetchPriority={i === 0 ? "high" : "low"}
          className={i === current ? "is-shown" : undefined}
        />
      ))}
      {!banner.title && (
        <Link
          href={banner.href}
          aria-label={banner.alt}
          className="absolute inset-0"
        />
      )}
      <div className="lk-hero-inner lk-wrap">
        {banner.title && (
          <div key={current} className="lk-copy" aria-live="polite">
            {banner.eyebrow && <span>{banner.eyebrow}</span>}
            <h2>{banner.title}</h2>
            {banner.text && <p>{banner.text}</p>}
            <Link href={banner.href}>
              {banner.action || "보러 가기"}
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
        {count > 1 && (
          <>
            <div className="lk-pagination">
              <strong>{String(current + 1).padStart(2, "0")}</strong>
              <div>
                {banners.map((item, i) => (
                  <Button
                    key={item.image.url + i}
                    variant="plain"
                    size="none"
                    aria-label={`${i + 1}번째 배너`}
                    aria-pressed={i === current}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <span>{String(count).padStart(2, "0")}</span>
            </div>
            <div className="lk-arrows">
              <Button
                variant="plain"
                size="none"
                aria-label={text.previousBanner}
                onClick={() => step(-1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="plain"
                size="none"
                aria-label={text.nextBanner}
                onClick={() => step(1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
