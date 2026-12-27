import { pageMetadata } from "@/lib/seo";
import DiscografiaPage from "@/views/DiscografiaPage";

export const metadata = pageMetadata("/discografia", "es");

export default function Page() {
  return <DiscografiaPage lang="es" />;
}
