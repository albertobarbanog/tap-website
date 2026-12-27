import PrensaContent from "@/components/PrensaContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/prensa", "es");

export default function Page() {
  return <PrensaContent />;
}
