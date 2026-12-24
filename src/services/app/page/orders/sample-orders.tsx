"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { shopText as t } from "@/lib/ui-text";
import { useShop } from "@/services/app/state/shop";

const subscribe = () => () => {};

/** 이 브라우저에 남은 견본 주문. */
export function SampleOrders() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { orders } = useShop();
  return (
    <main className="lk-panel">
      <h1>주문 내역</h1>
      {ready && !orders.length && (
        <div className="lk-empty">
          <p>아직 주문한 상품이 없어요.</p>
          <Link className="lk-primary" href="/products">
            {t.shop}
          </Link>
        </div>
      )}
      {ready &&
        orders.map((order) => (
          <section key={order.id}>
            <div className="lk-total">
              <h2>{order.orderedLabel}</h2>
              <b>{order.totalLabel}</b>
            </div>
            <ul>
              {order.items.map((item) => (
                <li key={item.skuId} className="lk-row lk-line" data-compact>
                  {item.image && (
                    <img
                      src={item.image.thumb ?? item.image.url}
                      width={item.image.width}
                      height={item.image.height}
                      alt=""
                    />
                  )}
                  <div>
                    <b>{item.name}</b>
                    <small>
                      {item.optionLabel}, {item.quantity}개
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      {ready && orders.length > 0 && <p>{t.sampleOrder}</p>}
    </main>
  );
}
