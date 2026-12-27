"use client";

import ReleaseCard from "@/components/ReleaseCard";
import StreamLinksRow from "@/components/StreamLinks";
import { useLanguage } from "@/context/LanguageContext";
import type { DictKey } from "@/lib/i18n";
import { formatReleaseDate } from "@/lib/formatDate";
import type { Collaboration, Release } from "@/lib/data";

const CATEGORIES: { type: Release["type"]; labelKey: DictKey }[] = [
  { type: "Álbum", labelKey: "discografia.albums" },
  { type: "EP", labelKey: "discografia.eps" },
  { type: "Single", labelKey: "discografia.singles" },
];

export default function DiscografiaContent({
  releases,
  collaborations,
}: {
  releases: Release[];
  collaborations: Collaboration[];
}) {
  const { t, lang } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <header className="mb-16 text-center">
        <span className="text-sm tracking-wider-label text-text-muted">
          {t("discografia.eyebrow")}
        </span>
        <h1 className="font-display mt-4 text-3xl tracking-wide-label text-text sm:text-5xl">
          {t("discografia.title")}
        </h1>
      </header>

      <div className="flex flex-col gap-20">
        {CATEGORIES.map(({ type, labelKey }) => {
          const items = releases.filter((r) => r.type === type);
          if (items.length === 0) return null;
          return (
            <section key={type}>
              <div className="mb-10 flex items-center gap-4">
                <span className="text-sm tracking-wider-label text-text-muted">
                  {t(labelKey)}
                </span>
                <div className="h-px flex-1 bg-line" />
              </div>
              <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
                {items.map((release) => (
                  <ReleaseCard key={release.id} release={release} />
                ))}
              </div>
            </section>
          );
        })}

        {collaborations.length > 0 && (
          <section
            id="colaboraciones"
            className="scroll-mt-[93px] md:scroll-mt-[142px]"
          >
            <div className="mb-10 flex items-center gap-4">
              <span className="text-sm tracking-wider-label text-text-muted">
                {t("discografia.collaborations")}
              </span>
              <div className="h-px flex-1 bg-line" />
            </div>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
              {collaborations.map((c) => (
                <article key={c.id} className="flex flex-col">
                  <div className="aspect-video w-full overflow-hidden bg-black">
                    <iframe
                      title={`${c.artist} — ${c.title}`}
                      src={`https://www.youtube.com/embed/${c.youtubeId}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="block h-full w-full border-0"
                    />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl tracking-wide-label text-text sm:text-2xl">
                        {c.title}{" "}
                        <span className="text-text-muted">
                          ({t("discografia.feat")} {c.feat})
                        </span>
                      </h3>
                      <p className="mt-1 text-sm text-text-muted">
                        {c.artist}
                        {c.album && ` · ${t("discografia.fromAlbum")} ${c.album}`}
                      </p>
                      <span className="font-mono text-xs text-text-faint">
                        {formatReleaseDate(c.releaseDate, lang)}
                      </span>
                    </div>
                    <StreamLinksRow links={c.links} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
