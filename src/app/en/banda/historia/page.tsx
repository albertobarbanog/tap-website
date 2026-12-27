import HistoriaContent from "@/components/HistoriaContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/banda/historia", "en");

export default function Page() {
  return <HistoriaContent />;
}
