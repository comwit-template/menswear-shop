"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { shopText as t } from "@/lib/ui-text";
import { LookArticle } from "@/services/app/_components/look-article";
import { useCatalog } from "@/services/app/state/catalog";

export default function Looks() {
  return (
    <AppScreen>
      <main className="lk-wrap lk-list">
        <div className="lk-section">
          <h1>{t.lookbook}</h1>
        </div>
        <Suspense fallback={<Skeleton className="mt-8 aspect-[5/4] w-full" />}>
          <LookList />
        </Suspense>
      </main>
    </AppScreen>
  );
}

function LookList() {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home?.looks.length)
    return <p className="lk-empty">아직 올린 코디가 없어요.</p>;
  return (
    <div className="lk-looks">
      {home.looks.map((look, index) => (
        <LookArticle key={look.title + index} look={look} />
      ))}
    </div>
  );
}
