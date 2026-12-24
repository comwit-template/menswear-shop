import { DetailScreen } from "@/lib/components/ui/app-screen";
import { storefrontText } from "@/lib/ui-text";
import { ShopActions } from "@/services/app/_components/shop-tools";
import Login from "@/services/app/page/login";

export default function Page() {
  return (
    <DetailScreen
      fallback="/account"
      title={storefrontText.pages.login}
      actions={<ShopActions />}
    >
      <Login />
    </DetailScreen>
  );
}

export const metadata = {
  title: "로그인",
  robots: { index: false, follow: false },
};
