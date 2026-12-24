import { DetailScreen } from "@/lib/components/ui/app-screen";
import { storefrontText } from "@/lib/ui-text";
import { ShopActions } from "@/services/app/_components/shop-tools";
import Orders from "@/services/app/page/orders";

export default function Page() {
  return (
    <DetailScreen
      fallback="/account"
      title={storefrontText.pages.orders}
      actions={<ShopActions />}
    >
      <Orders />
    </DetailScreen>
  );
}

export const metadata = {
  title: "주문 내역",
  robots: { index: false, follow: false },
};
