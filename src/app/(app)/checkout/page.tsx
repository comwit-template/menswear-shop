import Checkout from "@/services/app/page/checkout";

export default function Page() {
  return <Checkout />;
}

export const metadata = {
  title: "주문서",
  robots: { index: false, follow: false },
};
