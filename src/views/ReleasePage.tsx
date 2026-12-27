import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ReleaseContent from "@/components/ReleaseContent";
import { releases, type Release } from "@/lib/data";
import { dict, type Lang } from "@/lib/i18n";
import { lyrics, spanishLyrics } from "@/lib/lyrics";
import { releaseDetails } from "@/lib/release-details";
import { buildMetadata } from "@/lib/seo";
import { releasesJsonLd } from "@/lib/structured-data";

export const releaseParams = () => releases.map(({ id }) => ({ id }));

function getRelease(id: string): Release {
  return releases.find((r) => r.id === id) ?? notFound();
}

export function releaseMetadata(id: string, lang: Lang): Metadata {
  const { title, type, year, coverUrl } = getRelease(id);
  const kind = dict[`type.${type}`][lang];
  const description =
    lang === "en"
      ? `${title}, ${kind} by The Antarctica Project (${year}). Listen on your favorite platform, with tracklist${lyrics[id] ? ", lyrics" : ""} and credits.`
      : `${title}, ${type === "Single" ? "sencillo" : kind} de The Antarctica Project (${year}). Escúchalo en tu plataforma favorita: tracklist${lyrics[id] ? ", letras" : ""} y créditos.`;

  return buildMetadata({
    path: `/discografia/${id}`,
    lang,
    title,
    description,
    image: coverUrl,
  });
}

export default function ReleasePage({ id, lang }: { id: string; lang: Lang }) {
  const release = getRelease(id);

  return (
    <>
      <JsonLd data={releasesJsonLd([release], lang)[0]} />
      <ReleaseContent
        release={release}
        details={releaseDetails[id]}
        lyrics={lyrics[id]}
        lyricsLang={spanishLyrics.includes(id) ? "es" : "en"}
      />
    </>
  );
}
