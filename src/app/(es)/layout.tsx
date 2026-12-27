import SiteLayout from "@/components/SiteLayout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/", "es");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteLayout lang="es">{children}</SiteLayout>;
}
