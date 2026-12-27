import { pageMetadata } from "@/lib/seo";
import HomePage from "@/views/HomePage";

export const metadata = pageMetadata("/", "en");

// Re-render hourly so shows move from upcoming to past on their own.
export const revalidate = 3600;

export default function Page() {
  return <HomePage />;
}
