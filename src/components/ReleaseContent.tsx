"use client";

import Image from "next/image";
import Link from "@/components/LocalLink";
import type { ReactNode } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import AlbumCover from "@/components/AlbumCover";
import { platformIconMap } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { formatReleaseDate } from "@/lib/formatDate";
import type { DictKey, Lang } from "@/lib/i18n";
import type { Release } from "@/lib/data";
import type { ReleaseDetails } from "@/lib/release-details";

// "Gemini (05:34)" → title and duration.
function splitTrack(track: string) {
  const match = track.match(/^(.*) \((\d{2}:\d{2})\)$/);
  return { title: match?.[1] ?? track, duration: match?.[2] };
}

export default function ReleaseContent({
  release,
  details,
  lyrics,
  lyricsLang,
}: {
  release: Release;
  // Optional so a release can be published before its extras are written.
  details?: ReleaseDetails;
  lyrics?: Record<number, string>;
  lyricsLang: Lang;
}) {
  const { t, lang } = useLanguage();
  const tracks = release.tracklist.map(splitTrack);
  const platforms = [
    { key: "spotify", label: "Spotify", href: release.links.spotify },
    { key: "appleMusic", label: "Apple Music", href: release.links.appleMusic },
    { key: "tidal", label: "Tidal", href: release.links.tidal },
    { key: "bandcamp", label: "Bandcamp", href: release.bandcampUrl },
  ] as const;

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <Link
        href="/discografia"
        className="inline-flex items-center gap-2 text-xs tracking-wide-label text-text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> {t("release.back")}
      </Link>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        {release.coverUrl ? (
          <div className="relative aspect-square w-full overflow-hidden bg-bg-elevated">
            <Image
              src={release.coverUrl}
              alt={release.title}
              fill
              preload
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : (
          <AlbumCover
            seed={release.cover.seed}
            label={release.cover.label}
            type={release.type}
            year={release.year}
          />
        )}

        <div className="flex min-w-0 flex-col justify-center">
          <span className="font-mono text-xs tracking-wide-label text-text-muted">
            {t(`type.${release.type}` as DictKey).toUpperCase()} ·{" "}
            {formatReleaseDate(release.releaseDate, lang)}
          </span>
          <h1 className="font-display mt-3 text-balance break-words text-3xl tracking-wide-label text-text sm:text-4xl">
            {release.title}
          </h1>
          {release.feat && (
            <p className="mt-2 text-text-muted">
              {t("discografia.feat")} {release.feat}
            </p>
          )}

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {platforms
              .filter((p) => p.href)
              .map(({ key, label, href }) => {
                const Icon = platformIconMap[key];
                return (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 border border-line px-5 py-3.5 text-sm text-text transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon size={18} /> {label}
                    </a>
                  </li>
                );
              })}
          </ul>

          {details && (
            <iframe
              title={`${release.title} — Bandcamp`}
              src={`https://bandcamp.com/EmbeddedPlayer/${details.bandcampEmbed}/size=large/bgcol=0a0a0a/linkcol=A9C4D4/tracklist=false/artwork=none/transparent=true/`}
              width="100%"
              height="120"
              loading="lazy"
              className="mt-6 block w-full border-0"
            />
          )}
        </div>
      </div>

      <Section title={t("release.tracklist")}>
        <ol className="border-t border-line">
          {tracks.map((track, i) => {
            const row = (
              <>
                <span className="font-mono w-6 shrink-0 text-text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words">{track.title}</span>
                {track.duration && (
                  <span className="font-mono shrink-0 text-xs text-text-faint">
                    {track.duration}
                  </span>
                )}
              </>
            );
            const text = lyrics?.[i + 1];

            return (
              <li key={i} className="border-b border-line text-sm text-text-muted">
                {text ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-3 py-4 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                      {row}
                      <span className="flex shrink-0 items-center gap-1 text-xs text-accent">
                        {t("release.lyrics")}
                        <ChevronDown
                          size={14}
                          className="transition-transform group-open:rotate-180"
                        />
                      </span>
                    </summary>
                    <p
                      lang={lyricsLang}
                      className="whitespace-pre-line break-words pb-8 pl-9 leading-relaxed"
                    >
                      {text}
                    </p>
                  </details>
                ) : (
                  <div className="flex items-center gap-3 py-4">{row}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Section>

      {details?.youtubeId && (
        <Section title={t("release.video")}>
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
            <iframe
              title={`${release.title} — YouTube`}
              src={`https://www.youtube.com/embed/${details.youtubeId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="block h-full w-full border-0"
            />
          </div>
        </Section>
      )}

      {details && (
        <Section title={t("release.credits")}>
          <dl className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
            {details.credits.map(({ role, name }) => (
              <div key={role.en}>
                <dt className="text-xs text-text-faint">{role[lang]}</dt>
                <dd className="mt-1 text-sm text-text">{name}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 sm:mt-20">
      <div className="mb-8 flex items-center gap-4">
        <h2 className="text-sm tracking-wider-label text-text-muted">{title}</h2>
        <div className="h-px flex-1 bg-line" />
      </div>
      {children}
    </section>
  );
}
