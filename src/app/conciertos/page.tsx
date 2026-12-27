import type { Metadata } from "next";
import ConciertosContent from "@/components/ConciertosContent";
import JsonLd from "@/components/JsonLd";
import { splitConcerts } from "@/lib/shows";
import { concertsJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Conciertos — The Antarctica Project",
  description: "Próximas fechas y shows de The Antarctica Project.",
};

// Re-render hourly so shows move to the past list on their own.
export const revalidate = 3600;

export default function ConciertosPage() {
  const { upcoming, past } = splitConcerts();

  return (
    <>
      {upcoming.length > 0 && <JsonLd data={concertsJsonLd(upcoming)} />}
      <ConciertosContent upcoming={upcoming} past={past} />
    </>
  );
}
