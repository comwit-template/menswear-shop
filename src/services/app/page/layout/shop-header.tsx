"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useMobile } from "@comwit/ui";
import { Recover } from "@/lib/components/recover";
import { shopText as t } from "@/lib/ui-text";
import { AnnouncementBar } from "@/services/app/_components/announcement-bar";
import { ShopActions, Wordmark } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";

/**
 * 상세, 로그인, 주문서의 데스크톱 머리글. 휴대폰에서는 화면마다 뒤로가기 바가 있어 그리지 않는다.
 * 서버는 화면 폭을 모르므로 일단 그려 보내고, 좁은 화면에서는 CSS(`.lk-desktop`)가 가린다.
 */
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && isMobile ? null : (
    <>
      <Strip className="lk-desktop" />
      <Header className="lk-desktop" />
    </>
  );
}

export function ShopHeader() {
  return (
    <>
      <Strip />
      <Header />
    </>
  );
}

// 홈 정보를 받지 못해도 화면은 써야 하므로, 실패하면 띠와 콘텐츠 메뉴만 뺀다.
function Strip({ className }: { className?: string }) {
  return (
    <Recover>
      <Suspense fallback={null}>
        <AnnouncementBar className={className} />
      </Suspense>
    </Recover>
  );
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
          <Recover>
            <Suspense fallback={null}>
              <ContentMenu />
            </Suspense>
          </Recover>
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

/** 내용이 있을 때만 나오는 메뉴. */
function ContentMenu() {
  const path = usePathname();
  const menus = useCatalog((s) => s.home.suspend()).data?.menus;
  return t.contentNav
    .filter(([, , menu]) => menus?.[menu])
    .map(([label, href]) => (
      <Link
        key={href}
        href={href}
        aria-current={path === href ? "page" : undefined}
      >
        {label}
      </Link>
    ));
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
