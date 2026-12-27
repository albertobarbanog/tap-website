import MerchContent from "@/components/MerchContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/merch", "en");

export default function Page() {
  return <MerchContent />;
}
