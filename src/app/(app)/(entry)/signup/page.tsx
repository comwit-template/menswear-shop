import { DetailScreen } from "@/lib/components/ui/app-screen";
import { storefrontText } from "@/lib/ui-text";
import { ShopActions } from "@/services/app/_components/shop-tools";
import Signup from "@/services/app/page/signup";

export default function Page() {
  return (
    <DetailScreen
      fallback="/account"
      title={storefrontText.pages.signup}
      actions={<ShopActions />}
    >
      <Signup />
    </DetailScreen>
  );
}

export const metadata = {
  title: "회원가입",
  robots: { index: false, follow: false },
};
