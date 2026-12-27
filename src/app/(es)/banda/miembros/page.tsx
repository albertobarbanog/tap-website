import MiembrosContent from "@/components/MiembrosContent";
import { members } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/banda/miembros", "es");

export default function Page() {
  return <MiembrosContent members={members} />;
}
