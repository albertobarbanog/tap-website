import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ReleaseContent from "@/components/ReleaseContent";
import { releases } from "@/lib/data";
import { lyrics, spanishLyrics } from "@/lib/lyrics";
import { releaseDetails } from "@/lib/release-details";
import { releasesJsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return releases.map(({ id }) => ({ id }));
}

const findRelease = (id: string) => releases.find((r) => r.id === id);

export async function generateMetadata({
  params,
}: PageProps<"/discografia/[id]">): Promise<Metadata> {
  const { id } = await params;
  const release = findRelease(id);
  if (!release) notFound();

  const title = `${release.title} — The Antarctica Project`;
  const kind = release.type === "Single" ? "sencillo" : release.type;
  const extras = lyrics[id] ? "tracklist, letras y créditos" : "tracklist y créditos";
  const description = `${release.title}, ${kind} de The Antarctica Project (${release.year}). Escúchalo en tu plataforma favorita: ${extras}.`;
  const url = `/discografia/${id}`;
  const images = [release.coverUrl ?? "/images/og-cover.jpg"];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "The Antarctica Project",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ReleasePage({
  params,
}: PageProps<"/discografia/[id]">) {
  const { id } = await params;
  const release = findRelease(id);
  if (!release) notFound();

  return (
    <>
      <JsonLd data={releasesJsonLd([release])[0]} />
      <ReleaseContent
        release={release}
        details={releaseDetails[id]}
        lyrics={lyrics[id]}
        lyricsLang={spanishLyrics.includes(id) ? "es" : "en"}
      />
    </>
  );
}
