import { DetailScreen } from "@/lib/components/ui/app-screen";
import { storefrontText } from "@/lib/ui-text";
import Cart from "@/services/app/page/cart";

export const metadata = {
  title: "장바구니",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <DetailScreen fallback="/" title={storefrontText.pages.cart}>
      <Cart />
    </DetailScreen>
  );
}
