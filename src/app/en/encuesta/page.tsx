import EncuestaContent from "@/components/EncuestaContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/encuesta", "en");

export default function Page() {
  return <EncuestaContent />;
}
