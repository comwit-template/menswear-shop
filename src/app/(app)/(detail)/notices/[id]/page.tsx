import { Suspense } from "react";
import { DetailScreen } from "@/lib/components/ui/app-screen";
import { ShopActions } from "@/services/app/_components/shop-tools";
import { NoticeDetailRoute } from "@/services/app/page/notice-detail";

export const metadata = { title: "공지" };

export default function Page() {
  return (
    <DetailScreen fallback="/notices" title="공지" actions={<ShopActions />}>
      <Suspense fallback={<div className="min-h-dvh" role="status" />}>
        <NoticeDetailRoute />
      </Suspense>
    </DetailScreen>
  );
}
