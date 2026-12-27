import MerchContent from "@/components/MerchContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/merch", "es");

export default function Page() {
  return <MerchContent />;
}
