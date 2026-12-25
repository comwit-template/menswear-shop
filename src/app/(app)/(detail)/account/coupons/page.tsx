import { DetailScreen } from "@/lib/components/ui/app-screen";
import { ShopActions } from "@/services/app/_components/shop-tools";
import Coupons from "@/services/app/page/coupons";

export const metadata = {
  title: "쿠폰",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <DetailScreen fallback="/account" title="쿠폰" actions={<ShopActions />}>
      <Coupons />
    </DetailScreen>
  );
}
