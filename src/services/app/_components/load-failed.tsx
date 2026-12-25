"use client";
import Link from "next/link";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";

/** 본문을 못 받았을 때. 머리글과 탭은 그대로 두고 다시 부르거나 상품으로 갈 수 있게 한다. */
export function LoadFailed({ text }: { text: string }) {
  return (
    <div className="lk-empty" role="alert">
      <p>{text}</p>
      <div className="mx-auto flex max-w-md gap-2">
        <Button
          variant="plain"
          size="none"
          className="lk-primary"
          onClick={() => window.location.reload()}
        >
          다시 시도
        </Button>
        <Link className="lk-outline" href="/products">
          {t.shop}
        </Link>
      </div>
    </div>
  );
}
