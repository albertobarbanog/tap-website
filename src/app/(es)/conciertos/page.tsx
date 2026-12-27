import { pageMetadata } from "@/lib/seo";
import ConciertosPage from "@/views/ConciertosPage";

export const metadata = pageMetadata("/conciertos", "es");

// Re-render hourly so shows move from upcoming to past on their own.
export const revalidate = 3600;

export default function Page() {
  return <ConciertosPage lang="es" />;
}
