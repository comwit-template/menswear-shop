"use client";
import { formatMoney } from "@/lib/commerce";

export function CartSummary({
  subtotal,
  shipping,
  discount = 0,
  total,
}: {
  subtotal: number;
  shipping: number;
  /** 쿠폰 할인. 장바구니에는 없고 주문서에서 고른다. */
  discount?: number;
  total: number;
}) {
  return (
    <dl className="lk-summary">
      <div>
        <dt>상품 금액</dt>
        <dd>{formatMoney(subtotal)}</dd>
      </div>
      {discount > 0 && (
        <div>
          <dt>쿠폰 할인</dt>
          <dd>-{formatMoney(discount)}</dd>
        </div>
      )}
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
