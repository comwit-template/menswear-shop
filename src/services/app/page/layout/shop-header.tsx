"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useMobile } from "@comwit/ui";
import { shopText as t } from "@/lib/ui-text";
import { ShopActions, Wordmark } from "@/services/app/_components/shop-tools";

/**
 * 상세, 로그인, 주문서의 데스크톱 머리글. 휴대폰에서는 화면마다 뒤로가기 바가 있어 그리지 않는다.
 * 서버는 화면 폭을 모르므로 일단 그려 보내고, 좁은 화면에서는 CSS(`.lk-desktop`)가 가린다.
 */
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && isMobile ? null : <Header className="lk-desktop" />;
}

export function ShopHeader() {
  return <Header />;
}

function Header({ className = "" }: { className?: string }) {
  return (
    <header className={"shop-header " + className}>
      <div className="lk-wrap">
        <Wordmark />
        <nav aria-label="쇼핑 메뉴" className="lk-desktop">
          <Suspense fallback={<Menu current="" />}>
            <CurrentMenu />
          </Suspense>
        </nav>
        <ShopActions desktop />
      </div>
    </header>
  );
}

function CurrentMenu() {
  const path = usePathname();
  const edit = useSearchParams().get("edit");
  return <Menu current={edit ? `${path}?edit=${edit}` : path} />;
}

function Menu({ current }: { current: string }) {
  return t.nav.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={current === href ? "page" : undefined}
    >
      {label}
    </Link>
  ));
}
