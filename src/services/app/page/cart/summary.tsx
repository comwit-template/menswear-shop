"use client";
import { formatMoney } from "@/lib/commerce";

export function CartSummary({
  subtotal,
  shipping,
  total,
}: {
  subtotal: number;
  shipping: number;
  total: number;
}) {
  return (
    <dl className="lk-summary">
      <div>
        <dt>상품 금액</dt>
        <dd>{formatMoney(subtotal)}</dd>
      </div>
      <div>
        <dt>배송비</dt>
        <dd>{shipping ? formatMoney(shipping) : "무료"}</dd>
      </div>
      <div>
        <dt>총 주문 금액</dt>
        <dd>
          <strong>{formatMoney(total)}</strong>
        </dd>
      </div>
    </dl>
  );
}
