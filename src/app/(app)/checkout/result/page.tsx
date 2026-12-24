import CheckoutResult from "@/services/app/page/checkout-result";

export default function Page() {
  return <CheckoutResult />;
}

export const metadata = {
  title: "주문 결과",
  robots: { index: false, follow: false },
};
