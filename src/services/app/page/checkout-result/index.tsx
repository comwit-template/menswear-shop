"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { entityId } from "@/lib/commerce";
import { sampleShop } from "@/lib/shop-mode";
import { storefrontText } from "@/lib/ui-text";
import { SampleOrders } from "@/services/app/page/orders";

export default function CheckoutResult() {
  if (sampleShop) return <SampleOrders />;
  return (
    <main className="lk-panel">
      <h1>{storefrontText.pages["checkout-result"]}</h1>
      <Suspense>
        <Result />
      </Suspense>
    </main>
  );
}

/** 결제 여부는 주소의 값이 아니라 주문 내역에서 확인한다. */
function Result() {
  const params = useSearchParams();
  const order = entityId.safeParse(params.get("order"));
  return (
    <>
      <p>
        {params.get("payment") === "failed"
          ? "결제를 마치지 못했어요. 주문 내역에서 결제 상태를 확인해 주세요."
          : "주문 내역에서 결제 상태를 확인해 주세요."}
      </p>
      <Link
        className="lk-primary"
        href={
          order.success ? "/account/orders/" + order.data : "/account/orders"
        }
      >
        주문 확인하기
      </Link>
    </>
  );
}
