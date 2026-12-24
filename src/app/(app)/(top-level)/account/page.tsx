import Account from "@/services/app/page/account";

export const metadata = {
  title: "마이페이지",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Account />;
}
