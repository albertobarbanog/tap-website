import HistoriaContent from "@/components/HistoriaContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/banda/historia", "es");

export default function Page() {
  return <HistoriaContent />;
}
