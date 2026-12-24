import Link from "next/link";
import { brandName, shopInfo } from "@/lib/shop-info";

export function ShopFooter() {
  return (
    <footer className="lk-foot">
      <div>
        <strong>{brandName}</strong>
        <Link href="/products">전체 상품</Link>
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
