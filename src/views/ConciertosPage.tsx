import ConciertosContent from "@/components/ConciertosContent";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/i18n";
import { splitConcerts } from "@/lib/shows";
import { concertsJsonLd } from "@/lib/structured-data";

export default function ConciertosPage({ lang }: { lang: Lang }) {
  const { upcoming, past } = splitConcerts();

  return (
    <>
      {upcoming.length > 0 && <JsonLd data={concertsJsonLd(upcoming, lang)} />}
      <ConciertosContent upcoming={upcoming} past={past} />
    </>
  );
}
