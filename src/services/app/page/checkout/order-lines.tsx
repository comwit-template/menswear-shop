"use client";
import { formatMoney, type CartView } from "@/lib/commerce";

type Line = CartView["items"][number];

export function OrderLines({ items }: { items: Line[] }) {
  return (
    <ul>
      {items.map((line) => (
        <li key={line.skuId} className="lk-row lk-line" data-compact>
          {line.image && (
            <img
              src={line.image.thumb ?? line.image.url}
              width={line.image.width}
              height={line.image.height}
              alt=""
            />
          )}
          <div>
            <b>{line.name}</b>
            <small>
              {line.optionLabel}, {line.quantity}개
            </small>
          </div>
          <strong>{formatMoney(line.unitPrice * line.quantity)}</strong>
        </li>
      ))}
    </ul>
  );
}
