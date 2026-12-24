"use client";
import Link from "next/link";
import { shopText as t } from "@/lib/ui-text";

/** 견본 상점에는 계정이 없다. 로그인 주소를 직접 열었을 때 나온다. */
export function SampleNotice() {
  return (
    <main className="lk-panel lk-auth">
      <h1>견본 상점이에요</h1>
      <p>로그인하지 않아도 상품을 담고 주문서까지 볼 수 있어요.</p>
      <Link className="lk-primary" href="/products">
        {t.shop}
      </Link>
    </main>
  );
}
