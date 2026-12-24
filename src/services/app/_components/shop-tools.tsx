"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Heart,
  Ruler,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/lib/components/ui/dialog";
import { Input } from "@/lib/components/ui/input";
import { shopText as t } from "@/lib/ui-text";
import { useBag, useShop } from "@/services/app/state/shop";

export function Wordmark() {
  return (
    <Link className="lk-logo" href="/" aria-label={t.home}>
      <img src="/lowkey/wordmark.svg" alt="" width="149" height="28" />
    </Link>
  );
}

export function SearchButton() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <Button
        variant="plain"
        size="none"
        aria-label={t.search}
        onClick={() => setOpen(true)}
      >
        <Search />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>{t.search}</DialogTitle>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const query = new FormData(event.currentTarget).get("search");
              setOpen(false);
              router.push(
                "/products?search=" +
                  encodeURIComponent(String(query ?? "").trim()),
              );
            }}
          >
            <Input
              name="search"
              aria-label={t.search}
              placeholder={t.placeholder}
              maxLength={120}
              autoFocus
            />
            <Button type="submit" aria-label={t.search}>
              <ArrowRight />
            </Button>
          </form>
          <div className="flex flex-wrap gap-3">
            {t.keywords.map((word) => (
              <Link
                key={word}
                href={"/products?search=" + encodeURIComponent(word)}
                onClick={() => setOpen(false)}
              >
                #{word}
              </Link>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** 검색과 장바구니. 데스크톱 머리글에서는 찜과 마이페이지도 나온다. */
export function ShopActions({ desktop = false }: { desktop?: boolean }) {
  const { items } = useBag();
  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <div className="lk-tools">
      <SearchButton />
      {desktop && (
        <>
          <Link href="/saved" aria-label={t.saved} className="lk-desktop">
            <Heart />
          </Link>
          <Link href="/account" aria-label={t.account} className="lk-desktop">
            <UserRound />
          </Link>
        </>
      )}
      <Link
        href="/cart"
        aria-label={count ? `${t.cart} ${count}개` : t.cart}
        className="relative"
      >
        <ShoppingBag />
        {count > 0 && <b>{count}</b>}
      </Link>
    </div>
  );
}

export function HeightPicker() {
  const { height, setHeight } = useShop();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        className="lk-height"
        size="none"
        variant="plain"
        onClick={() => setOpen(true)}
      >
        <Ruler /> {height ? height + "cm" : t.height}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>{t.height}</DialogTitle>
          <p>
            키를 입력하면 바지 기장을 추천해 드려요. 평소 입는 바지의 총장과
            비교해 보세요.
          </p>
          <form
            className="flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setHeight(
                Number(new FormData(event.currentTarget).get("height")),
              );
              setOpen(false);
            }}
          >
            <Input
              type="number"
              name="height"
              aria-label="키 (cm)"
              placeholder="165"
              defaultValue={height || undefined}
              required
              min="140"
              max="210"
              inputMode="numeric"
            />
            cm
            <Button type="submit">적용</Button>
          </form>
          {height > 0 && (
            <Button
              variant="ghost"
              onClick={() => {
                setHeight(0);
                setOpen(false);
              }}
            >
              초기화
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
