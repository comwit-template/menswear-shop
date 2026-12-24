import Saved from "@/services/app/page/saved";

export const metadata = {
  title: "찜한 상품",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Saved />;
}
