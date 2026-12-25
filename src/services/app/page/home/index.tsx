"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { HomeContent } from "./content";
import { HomeSkeleton } from "./skeleton";
export default function Home() {
  return (
    <AppScreen>
      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent />
      </Suspense>
    </AppScreen>
  );
}
