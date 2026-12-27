"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import Link from "@/components/LocalLink";
import { useLanguage } from "@/context/LanguageContext";
import type { DictKey } from "@/lib/i18n";
import {
  bookingEmail,
  epkUrl,
  latestVideo,
  liveVideo,
  members,
} from "@/lib/data";

const PHOTOS = [
  { src: "/images/hero-band.jpg", width: 2400, height: 1600 },
  { src: "/images/hero-band-2.jpg", width: 2400, height: 1600 },
  { src: "/images/hero-band-3.jpg", width: 2400, height: 1600 },
  { src: "/images/banda-historia.jpg", width: 1800, height: 2699 },
];

const LOGOS = [
  { src: "/images/logo-full.png", width: 1438, height: 557 },
  { src: "/images/logo-mark.png", width: 337, height: 585 },
];

const NOMINATIONS = [
  "prensa.nomination1",
  "prensa.nomination2",
  "prensa.nomination3",
] as const;

const videoId = (url: string) => new URL(url).searchParams.get("v");

export default function PrensaContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <header className="text-center">
        <span className="text-sm tracking-wider-label text-text-muted">
          {t("prensa.eyebrow")}
        </span>
        <h1 className="font-display mt-4 text-4xl tracking-wide-label text-text sm:text-5xl">
          {t("prensa.title")}
        </h1>
        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={`mailto:${bookingEmail}`}
            className="flex max-w-full items-center gap-2 break-all border border-text px-5 py-3 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent sm:px-7"
          >
            <Mail size={14} className="shrink-0" /> {bookingEmail}
          </a>
          <a
            href={epkUrl}
            download
            className="flex items-center gap-2 px-7 py-3 text-xs tracking-wide-label text-text-muted transition-colors hover:text-accent"
          >
            <Download size={14} className="shrink-0" /> {t("prensa.epk")}
          </a>
        </div>
      </header>

      <Section title={t("prensa.bio")}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_300px] md:gap-16">
          <div className="flex flex-col gap-5 leading-relaxed text-text">
            <p>{t("prensa.bio1")}</p>
            <p>{t("prensa.bio2")}</p>
            <Link
              href="/banda/historia"
              className="mt-2 inline-flex w-fit items-center gap-2 border-b border-accent-dim pb-1 text-xs tracking-wide-label text-accent transition-opacity hover:opacity-75"
            >
              {t("prensa.fullBio")} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex flex-col gap-8 text-sm text-text-muted">
            <div>
              <h3 className="text-xs text-text-faint">{t("prensa.lineup")}</h3>
              <ul className="mt-3 flex flex-col gap-1.5">
                {members.map((m) => (
                  <li key={m.id}>
                    <span className="text-text">{m.name}</span>,{" "}
                    {t(`role.${m.role}` as DictKey).toLowerCase()}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs text-text-faint">
                {t("prensa.nominations")}
              </h3>
              <ul className="mt-3 flex flex-col gap-1.5">
                {NOMINATIONS.map((key) => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
        <Section title={t("prensa.live")}>
          <Video {...liveVideo} />
        </Section>
        <Section title={t("prensa.latestVideo")}>
          <Video {...latestVideo} />
        </Section>
      </div>

      <Section title={t("prensa.photos")}>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {PHOTOS.map((p) => (
            <li key={p.src}>
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-bg-elevated">
                <Image
                  src={p.src}
                  alt="The Antarctica Project"
                  fill
                  sizes="(max-width: 640px) 100vw, 550px"
                  className="object-contain"
                />
              </div>
              <DownloadLink {...p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("prensa.logos")}>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {LOGOS.map((p) => (
            <li key={p.src}>
              <div className="flex h-48 items-center justify-center border border-line p-8">
                <Image
                  src={p.src}
                  alt="Logo The Antarctica Project"
                  width={p.width}
                  height={p.height}
                  sizes="300px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <DownloadLink {...p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("prensa.booking")}>
        <a
          href={`mailto:${bookingEmail}`}
          className="break-all font-mono text-sm text-text transition-colors hover:text-accent"
        >
          {bookingEmail}
        </a>
        <p className="mt-3 text-sm text-text-muted">{t("prensa.rider")}</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <div className="mb-8 flex items-center gap-4">
        <h2 className="text-sm tracking-wider-label text-text-muted">{title}</h2>
        <div className="h-px flex-1 bg-line" />
      </div>
      {children}
    </section>
  );
}

function Video({ title, url }: { title: string; url: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
      <iframe
        title={title}
        src={`https://www.youtube.com/embed/${videoId(url)}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        className="block h-full w-full border-0"
      />
    </div>
  );
}

function DownloadLink({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  const { t } = useLanguage();
  return (
    <a
      href={src}
      download={`the-antarctica-project-${src.split("/").pop()}`}
      className="mt-3 flex w-fit items-center gap-2 text-xs text-text-muted transition-colors hover:text-accent"
    >
      <Download size={13} /> {t("prensa.download")}
      <span className="font-mono text-text-faint">
        {width} × {height}
      </span>
    </a>
  );
}
