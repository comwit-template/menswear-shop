"use client";
import { Suspense } from "react";
import { Recover } from "@/lib/components/recover";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { LoadFailed } from "@/services/app/_components/load-failed";
import { HomeContent } from "./content";
import { HomeSkeleton } from "./skeleton";
export default function Home() {
  return (
    <AppScreen>
      <Recover
        fallback={
          <main>
            <LoadFailed text="홈을 불러오지 못했어요." />
          </main>
        }
      >
        <Suspense fallback={<HomeSkeleton />}>
          <HomeContent />
        </Suspense>
      </Recover>
    </AppScreen>
  );
}
