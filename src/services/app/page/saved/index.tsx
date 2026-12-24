"use client";
import Link from "next/link";
import { Suspense, useSyncExternalStore } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { shopText as t } from "@/lib/ui-text";
import {
  ProductCard,
  ProductGridBones,
} from "@/services/app/_components/product-card";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";
import { useShop } from "@/services/app/state/shop";

const subscribe = () => () => {};

export default function Saved() {
  return (
    <AppScreen>
      <main className="lk-wrap lk-list">
        <div className="lk-section">
          <h1>{t.saved}</h1>
          <HeightPicker />
        </div>
        <SavedList />
      </main>
    </AppScreen>
  );
}

function SavedList() {
  // 찜은 이 브라우저에 있어서 서버가 그린 첫 화면에는 없다.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { likes } = useShop();
  if (!ready) return null;
  if (!likes.length)
    return (
      <div className="lk-empty">
        <p>하트를 눌러 마음에 드는 상품을 저장하세요.</p>
        <Link className="lk-outline" href="/products">
          {t.shop}
        </Link>
      </div>
    );
  return (
    <div className="mt-6">
      <Suspense fallback={<ProductGridBones count={4} />}>
        <ul className="lk-grid">
          {likes.map((id) => (
            <SavedItem key={id} id={id} />
          ))}
        </ul>
      </Suspense>
    </div>
  );
}

/** 지웠거나 판매를 멈춘 상품은 그리지 않는다. */
function SavedItem({ id }: { id: string }) {
  const product = useCatalog((s) => s.detail.suspend(id)).data;
  return product ? (
    <li>
      <ProductCard product={product} />
    </li>
  ) : null;
}
