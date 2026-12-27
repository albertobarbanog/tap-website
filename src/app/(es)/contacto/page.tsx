import ContactoContent from "@/components/ContactoContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contacto", "es");

export default function Page() {
  return <ContactoContent />;
}
