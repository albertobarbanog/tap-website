import { pageMetadata } from "@/lib/seo";
import DiscografiaPage from "@/views/DiscografiaPage";

export const metadata = pageMetadata("/discografia", "en");

export default function Page() {
  return <DiscografiaPage lang="en" />;
}
