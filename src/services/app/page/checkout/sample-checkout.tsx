"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatMoney } from "@/lib/commerce";
import { AddressSearch } from "@/lib/components/address-search";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { shopText as t } from "@/lib/ui-text";
import { useHydrated } from "@/lib/use-hydrated";
import { useBag, type SampleOrder } from "@/services/app/state/shop";
import { CartSummary } from "@/services/app/page/cart/summary";
import { CouponPicker, useChosenCoupon } from "./coupon-picker";
import { OrderLines } from "./order-lines";

/** 견본 주문서. 적은 배송지는 어디에도 저장하지 않고, 주문은 이 브라우저에만 남긴다. */
export function SampleCheckout() {
  const ready = useHydrated();
  const bag = useBag();
  const [order, setOrder] = useState<SampleOrder | null>(null);
  const [couponId, setCouponId] = useState<string | null>(null);
  const coupon = useChosenCoupon(bag.items, couponId);
  const discount = coupon?.discount ?? 0;
  // 이 화면은 떠난 뒤에도 남아 있으므로, 새로 담으면 다시 주문서를 보여 준다.
  if (order && !bag.items.length)
    return (
      <main className="lk-panel">
        <h1>주문 체험 완료</h1>
        <p>{t.sampleOrder} 체험 내역은 이 브라우저에서만 볼 수 있습니다.</p>
        <Link className="lk-primary" href="/account/orders">
          주문 내역 보기
        </Link>
        <Link className="lk-outline" href="/products">
          {t.shop}
        </Link>
      </main>
    );
  if (!ready || !bag.items.length)
    return (
      <main className="lk-panel">
        <h1>주문서</h1>
        {ready && (
          <div className="lk-empty">
            <p>{t.empty}</p>
            <Link className="lk-primary" href="/products">
              {t.shop}
            </Link>
          </div>
        )}
      </main>
    );
  return (
    <main className="lk-panel">
      <h1>주문서</h1>
      <OrderLines items={bag.items} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setOrder(bag.placeSampleOrder(coupon ?? undefined));
          setCouponId(null);
        }}
      >
        <h2>배송지</h2>
        <p>
          배송지와 연락처는 비워 두셔도 됩니다. 주문 체험 중 입력한 배송 정보는
          저장하지 않습니다.
        </p>
        <AddressFields />
        <CouponPicker
          items={bag.items}
          selected={coupon?.id ?? null}
          onChange={(next) => setCouponId(next?.id ?? null)}
        />
        <CartSummary
          {...bag}
          discount={discount}
          total={bag.total - discount}
        />
        <Button
          className="lk-primary"
          variant="plain"
          size="none"
          type="submit"
        >
          {formatMoney(bag.total - discount)} 주문 체험하기
        </Button>
        <p>{t.sampleOrder}</p>
      </form>
    </main>
  );
}

function AddressFields() {
  const [place, setPlace] = useState({ postalCode: "", address: "" });
  const detail = useRef<HTMLInputElement>(null);
  return (
    <>
      <TextField label="받는 분">
        <Input name="name" autoComplete="off" placeholder="홍길동" />
      </TextField>
      <TextField label="연락처">
        <Input
          name="phone"
          inputMode="tel"
          autoComplete="off"
          placeholder="010-0000-0000"
        />
      </TextField>
      <div className="flex items-end gap-2">
        <TextField label="우편번호" className="flex-1">
          <Input
            name="postalCode"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            placeholder="00000"
            value={place.postalCode}
            onChange={(event) =>
              setPlace({ ...place, postalCode: event.target.value })
            }
          />
        </TextField>
        <AddressSearch
          onSelect={(value) => {
            setPlace(value);
            // 창이 닫히며 초점을 되돌린 다음에 상세 주소로 옮긴다.
            window.setTimeout(() => detail.current?.focus(), 300);
          }}
        />
      </div>
      <TextField label="주소">
        <Input
          name="address"
          autoComplete="off"
          placeholder="도로명 주소"
          value={place.address}
          onChange={(event) =>
            setPlace({ ...place, address: event.target.value })
          }
        />
      </TextField>
      <TextField label="상세 주소">
        <Input ref={detail} name="detail" placeholder="동·호수, 층" />
      </TextField>
    </>
  );
}
