"use client";
import Link from "next/link";
import { brandName, shopInfo } from "@/lib/shop-info";
import { useCatalog } from "@/services/app/state/catalog";

/** 내용이 있을 때만 나온다. */
const LINKS = [
  ["이벤트", "/events", "events"],
  ["매거진", "/magazine", "articles"],
  ["공지", "/notices", "notices"],
  ["자주 묻는 것", "/faq", "faqs"],
] as const;

export function ShopFooter() {
  const menus = useCatalog((s) => s.home).data?.menus;
  return (
    <footer className="lk-foot">
      <div>
        <strong>{brandName}</strong>
        <Link href="/products">전체 상품</Link>
        {LINKS.filter(([, , menu]) => menus?.[menu]).map(([name, href]) => (
          <Link key={href} href={href}>
            {name}
          </Link>
        ))}
        <Link href="/account/orders">주문 내역</Link>
        <Link href="/account">마이페이지</Link>
      </div>
      <p>
        {shopInfo.company} · 대표 {shopInfo.owner} · 사업자등록번호{" "}
        {shopInfo.businessNumber} · 통신판매업 {shopInfo.mailOrderNumber}
        <br />
        {[shopInfo.address, shopInfo.hours, shopInfo.phone, shopInfo.email]
          .filter(Boolean)
          .join(" · ")}
      </p>
    </footer>
  );
}
