import { buildMetadata } from "@/lib/seo";
import Looks from "@/services/app/page/looks";

export const metadata = buildMetadata({ title: "코디북", path: "/looks" });

export default function Page() {
  return <Looks />;
}
