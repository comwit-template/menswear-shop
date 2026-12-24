"use client";
import { useRef, useState } from "react";
import type { ProductView } from "@/lib/commerce";
import { thumbBackground } from "@/lib/image";
import { Button } from "@/lib/components/ui/button";
import { colorImage } from "@/services/app/state/shop";

/** 고른 색상의 사진으로 시작한다. 색상이 바뀌면 부모가 `key` 로 다시 연다. */
export function Gallery({
  product,
  color,
}: {
  product: ProductView;
  color: string | undefined;
}) {
  const photos = [
    ...product.images,
    ...product.detail.scenes.map((scene) => scene.image),
  ].slice(0, 6);
  const first = colorImage(product, color);
  const [url, setUrl] = useState(first?.url);
  const start = useRef(0);
  const index = Math.max(
    0,
    photos.findIndex((photo) => photo.url === url),
  );
  const image = photos[index];
  if (!image) return <div className="lk-gallery" />;
  return (
    <div className="lk-gallery">
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={product.name}
        style={thumbBackground(image)}
        onTouchStart={(event) => {
          start.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const moved = event.changedTouches[0].clientX - start.current;
          const next = photos[index + (moved < 0 ? 1 : -1)];
          if (Math.abs(moved) > 45 && next) setUrl(next.url);
        }}
      />
      {photos.length > 1 && (
        <div>
          {photos.map((photo, i) => (
            <Button
              key={photo.url}
              variant="plain"
              size="none"
              aria-pressed={i === index}
              aria-label={"상품 사진 " + (i + 1)}
              onClick={() => setUrl(photo.url)}
            >
              <img src={photo.thumb ?? photo.url} alt="" />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
