"use client";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { Recover } from "@/lib/components/recover";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { sampleShop } from "@/lib/shop-mode";
import { shopText as t } from "@/lib/ui-text";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";
import { useUser } from "@/services/app/state/user";

const LINKS = [
  [t.saved, "/saved"],
  [t.cart, "/cart"],
  ["주문 내역", "/account/orders"],
];
/** 내용이 있을 때만 나온다. */
const CONTENT_LINKS = [
  ["쿠폰", "/account/coupons", "coupons"],
  ["이벤트", "/events", "events"],
  ["매거진", "/magazine", "articles"],
  ["공지", "/notices", "notices"],
  ["자주 묻는 것", "/faq", "faqs"],
] as const;

export default function Account() {
  const user = useUser((s) => ({
    me: s.me.data,
    busy: s.isLoading,
    actions: s.actions,
  }));
  return (
    <AppScreen>
      <main className="lk-panel">
        <h1>{user.me ? user.me.name + " 님" : t.account}</h1>
        {user.me && <p>{user.me.email}</p>}
        {!user.me && !sampleShop && (
          <div className="flex gap-2">
            <Link href="/login" className="lk-primary">
              로그인
            </Link>
            <Link href="/signup" className="lk-outline">
              회원가입
            </Link>
          </div>
        )}
        <div>
          <div className="lk-row">
            내 기장 추천
            <HeightPicker />
          </div>
          {LINKS.map(([name, href]) => (
            <LinkRow key={href} name={name} href={href} />
          ))}
          <Recover>
            <Suspense fallback={null}>
              <ContentLinks />
            </Suspense>
          </Recover>
        </div>
        {user.me && (
          <Button
            variant="outline"
            disabled={user.busy}
            onClick={() => void user.actions.signOut()}
          >
            로그아웃
          </Button>
        )}
      </main>
    </AppScreen>
  );
}

function ContentLinks() {
  const menus = useCatalog((s) => s.home.suspend()).data?.menus;
  return CONTENT_LINKS.filter(([, , menu]) => menus?.[menu]).map(
    ([name, href]) => <LinkRow key={href} name={name} href={href} />,
  );
}

function LinkRow({ name, href }: { name: string; href: string }) {
  return (
    <Link className="lk-row" href={href}>
      {name}
      <ChevronRight size={20} />
    </Link>
  );
}
