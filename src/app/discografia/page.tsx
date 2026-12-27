import type { Metadata } from "next";
import DiscografiaContent from "@/components/DiscografiaContent";
import JsonLd from "@/components/JsonLd";
import { collaborations, releases } from "@/lib/data";
import { releasesJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Discografía — The Antarctica Project",
  description: "Álbumes, EPs y singles de The Antarctica Project.",
};

export default function DiscografiaPage() {
  return (
    <>
      <JsonLd data={releasesJsonLd(releases)} />
      <DiscografiaContent
        releases={releases}
        collaborations={collaborations}
      />
    </>
  );
}
