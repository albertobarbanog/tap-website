import DiscografiaContent from "@/components/DiscografiaContent";
import JsonLd from "@/components/JsonLd";
import { collaborations, releases } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { releasesJsonLd } from "@/lib/structured-data";

export default function DiscografiaPage({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={releasesJsonLd(releases, lang)} />
      <DiscografiaContent
        releases={releases}
        collaborations={collaborations}
      />
    </>
  );
}
