"use client";
import Link from "next/link";
import { shopText as t } from "@/lib/ui-text";

/** 견본 상점에는 계정이 없다. 로그인 주소를 직접 열었을 때 나온다. */
export function SampleNotice() {
  return (
    <main className="lk-panel lk-auth">
      <h1>로그인 없이 주문 체험하기</h1>
      <p>{t.sampleOrder}</p>
      <Link className="lk-primary" href="/products">
        {t.shop}
      </Link>
    </main>
  );
}
