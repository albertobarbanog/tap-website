import PrensaContent from "@/components/PrensaContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/prensa", "en");

export default function Page() {
  return <PrensaContent />;
}
