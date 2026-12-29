import GaleriaContent from "@/components/GaleriaContent";
import { getBandaPhotosWithSize } from "@/lib/banda-photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/banda/galeria", "en");

export default function Page() {
  return <GaleriaContent photos={getBandaPhotosWithSize()} />;
}
