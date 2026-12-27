import SiteLayout from "@/components/SiteLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/", "en");

export default function RootLayout({ children }: LayoutProps<"/en">) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
