"use client";

import Image from "next/image";
import Link from "@/components/LocalLink";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Disc3,
  Images,
  Mail,
  Newspaper,
  Play,
  Users,
} from "lucide-react";
import AlbumCover from "@/components/AlbumCover";
import NextShow from "@/components/NextShow";
import FotoCarousel from "@/components/FotoCarousel";
import HeroCarousel from "@/components/HeroCarousel";
import SubscribeForm from "@/components/SubscribeForm";
import { PayPalIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { DictKey } from "@/lib/i18n";
import { formatReleaseDate } from "@/lib/formatDate";
import type { Release, Concert } from "@/lib/data";
import {
  latestVideo,
  youtubeUrl,
  spotifyPlaylistId,
  youtubePlaylistId,
  paypalUrl,
} from "@/lib/data";

export default function HomeContent({
  latest,
  nextShow,
  bandaPhotos,
}: {
  latest: Release;
  nextShow: Concert | undefined;
  bandaPhotos: string[];
}) {
  const { t, lang } = useLanguage();

  return (
    <div>
      <section className="relative -mt-px flex h-[calc(100vh-61px)] min-h-[560px] w-full items-end overflow-hidden bg-black md:h-[calc(100vh-110px)]">
        <HeroCarousel
          desktopPhotos={[
            "/images/hero-band.jpg",
            "/images/hero-band-2.jpg",
            "/images/hero-band-3.jpg",
          ]}
          mobilePhotos={[
            "/images/hero-band-mobile.jpg",
            "/images/hero-band-mobile-2.jpg",
            "/images/hero-band-mobile-3.jpg",
          ]}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-16 text-center sm:pb-24">
          <span className="font-mono text-[11px] tracking-wider-label text-accent [text-shadow:0_1px_6px_rgb(0_0_0_/_70%)]">
            {t("home.eyebrow")}
          </span>
          <h1 className="font-display mt-5 text-balance text-4xl leading-[1.05] tracking-wide-label text-text [text-shadow:0_2px_12px_rgb(0_0_0_/_75%)] sm:text-6xl md:text-7xl">
            THE ANTARCTICA
            <br />
            PROJECT
          </h1>
          <div className="mt-6 h-px w-16 bg-accent-dim" />
          <p className="mt-6 max-w-md text-balance text-sm leading-relaxed text-text-muted [text-shadow:0_1px_8px_rgb(0_0_0_/_70%)] sm:text-base">
            {t("home.tagline")}
          </p>

          {nextShow && <HeroShow show={nextShow} />}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
            <a
              href={latestVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
            >
              <Play size={13} className="fill-current" />
              {t("home.watchVideo")}
            </a>
            {!nextShow && (
              <Link
                href="/conciertos"
                className="px-7 py-3 text-xs tracking-wide-label text-text-muted transition-colors hover:text-accent"
              >
                {t("home.upcomingShows")}
              </Link>
            )}
          </div>
        </div>

        <a
          href={nextShow ? "#proximos-shows" : "#ultimo-lanzamiento"}
          aria-label={t("home.nextSectionAria")}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-text-faint transition-colors hover:text-accent sm:block"
        >
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </section>

      {nextShow && (
        <section
          id="proximos-shows"
          className="scroll-mt-[61px] border-t border-line bg-bg-elevated md:scroll-mt-[110px]"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <SectionTitle>{t("home.nextShow")}</SectionTitle>

            <NextShow concert={nextShow} />

            <Link
              href="/conciertos"
              className="mt-8 inline-flex w-fit items-center gap-2 border-b border-accent-dim pb-1 text-xs tracking-wide-label text-accent transition-opacity hover:opacity-75"
            >
              {t("home.seeAllDates")} <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}

      <section
        id="ultimo-lanzamiento"
        className="scroll-mt-[61px] border-t border-line bg-bg md:scroll-mt-[110px]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("home.latestRelease")}</SectionTitle>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-[340px_1fr] md:gap-16">
            {latest.coverUrl ? (
              <div className="relative aspect-square w-full max-w-sm overflow-hidden bg-bg-elevated">
                <Image
                  src={latest.coverUrl}
                  alt={latest.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover"
                />
              </div>
            ) : (
              <AlbumCover
                seed={latest.cover.seed}
                label={latest.cover.label}
                type={latest.type}
                year={latest.year}
                className="max-w-sm"
              />
            )}

            <div className="flex flex-col justify-center">
              <span className="font-mono text-xs tracking-wide-label text-text-muted">
                {t(`type.${latest.type}` as DictKey).toUpperCase()} ·{" "}
                {formatReleaseDate(latest.releaseDate, lang)}
              </span>
              <h3 className="font-display mt-3 text-3xl tracking-wide-label text-text sm:text-4xl">
                {latest.title}
              </h3>
              <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 text-sm text-text-muted sm:grid-cols-2">
                {latest.tracklist.map((track, i) => (
                  <li key={track} className="flex gap-3">
                    <span className="font-mono text-text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {track}
                  </li>
                ))}
              </ol>
              <Link
                href={`/discografia/${latest.id}`}
                className="mt-10 flex w-fit items-center gap-2 border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
              >
                {t("release.view")} <ArrowRight size={14} />
              </Link>
              <Link
                href="/discografia"
                className="mt-6 inline-flex w-fit items-center gap-2 border-b border-accent-dim pb-1 text-xs tracking-wide-label text-accent transition-opacity hover:opacity-75"
              >
                {t("home.seeFullDiscography")} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("subscribe.title")}</SectionTitle>

          <CalloutPanel
            icon={<Mail size={30} />}
            title={t("home.subscribeHeadline")}
            desc={t("subscribe.desc")}
          >
            <SubscribeForm prominent />
          </CalloutPanel>
        </div>
      </section>

      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("home.videos")}</SectionTitle>

          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
            <iframe
              title="YouTube Playlist"
              src={`https://www.youtube.com/embed/videoseries?list=${youtubePlaylistId}`}
              width="100%"
              height="100%"
              style={{ border: "none" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="block w-full"
            />
          </div>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit items-center gap-2 border-b border-accent-dim pb-1 text-xs tracking-wide-label text-accent transition-opacity hover:opacity-75"
          >
            {t("home.videosCta")} <ArrowRight size={14} />
          </a>
        </div>
      </section>

      <section className="border-t border-line bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("home.playlist")}</SectionTitle>

          <p className="mb-6 text-sm text-text-muted">
            {t("home.playlistDesc")}
          </p>

          <div className="overflow-hidden rounded-xl bg-black">
            <iframe
              title="Spotify Playlist"
              src={`https://open.spotify.com/embed/playlist/${spotifyPlaylistId}?utm_source=generator&theme=0`}
              width="100%"
              height="450"
              style={{ border: "none", backgroundColor: "#000000" }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full"
            />
          </div>
        </div>
      </section>

      {bandaPhotos.length > 0 && (
        <section className="border-t border-line bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <SectionTitle>{t("home.gallery")}</SectionTitle>

            <FotoCarousel photos={bandaPhotos} />

            <Link
              href="/banda/galeria"
              className="mt-8 inline-flex w-fit items-center gap-2 border-b border-accent-dim pb-1 text-xs tracking-wide-label text-accent transition-opacity hover:opacity-75"
            >
              {t("home.galleryCta")} <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("home.support")}</SectionTitle>

          <CalloutPanel
            icon={<PayPalIcon size={30} />}
            title={t("home.supportHeadline")}
            desc={t("home.supportDesc")}
          >
            <a
              href={paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 border border-accent bg-accent px-7 py-4 text-xs font-semibold tracking-wide-label text-black transition-colors hover:border-text hover:bg-text"
            >
              {t("home.supportCta")} <ArrowRight size={14} />
            </a>
          </CalloutPanel>
        </div>
      </section>

      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle>{t("home.quickLinks")}</SectionTitle>

          <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
            <QuickLink
              href="/conciertos"
              icon={<CalendarDays size={22} />}
              label={t("home.qlShows")}
              desc={t("home.qlShowsDesc")}
            />
            <QuickLink
              href="/discografia"
              icon={<Disc3 size={22} />}
              label={t("home.qlDiscography")}
              desc={t("home.qlDiscographyDesc")}
            />
            <QuickLink
              href="/banda/historia"
              icon={<Users size={22} />}
              label={t("home.qlBand")}
              desc={t("home.qlBandDesc")}
            />
            <QuickLink
              href="/banda/galeria"
              icon={<Images size={22} />}
              label={t("nav.gallery")}
              desc={t("home.qlGalleryDesc")}
            />
            <QuickLink
              href="/encuesta"
              icon={<ClipboardList size={22} />}
              label={t("nav.survey")}
              desc={t("home.qlSurveyDesc")}
            />
            <QuickLink
              href="/prensa"
              icon={<Newspaper size={22} />}
              label={t("nav.press")}
              desc={t("home.pressDesc")}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-10 flex items-center gap-5 sm:mb-12">
      <h2 className="font-display text-xl leading-tight tracking-wide-label text-text sm:text-3xl">
        {children}
      </h2>
      <div className="h-px flex-1 bg-line-strong" />
    </div>
  );
}

function HeroShow({ show }: { show: Concert }) {
  const { t, lang } = useLanguage();
  const date = new Date(`${show.date}T12:00:00`)
    .toLocaleDateString(lang === "en" ? "en-US" : "es-CL", {
      day: "numeric",
      month: "short",
    })
    .replace(".", "")
    .toUpperCase();
  const className =
    "group mt-8 flex items-stretch border border-accent bg-black/60 text-left transition-colors hover:bg-black/85";
  const content = (
    <>
      <span className="font-display flex items-center border-r border-accent/40 px-4 py-3 text-base font-semibold tracking-wide whitespace-nowrap text-accent sm:px-5 sm:text-xl">
        {date}
      </span>
      <span className="flex flex-col justify-center px-4 py-3 sm:px-5">
        <span className="text-[11px] text-text-muted">{t("home.nextShow")}</span>
        <span className="text-sm text-text">{show.venue}</span>
      </span>
      <span className="flex items-center gap-2 bg-accent px-4 text-xs font-semibold text-black transition-colors group-hover:bg-text sm:px-5">
        {show.ticketUrl && t("home.tickets")} <ArrowRight size={14} />
      </span>
    </>
  );

  return show.ticketUrl ? (
    <a
      href={show.ticketUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href="/conciertos" className={className}>
      {content}
    </Link>
  );
}

function CalloutPanel({
  icon,
  title,
  desc,
  children,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 border border-accent-dim bg-bg-card p-8 sm:p-12 lg:grid-cols-[1fr_400px] lg:gap-16">
      <div>
        <div className="text-accent">{icon}</div>
        <h3 className="font-display mt-6 text-balance text-2xl leading-tight tracking-wide text-text sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-text-muted sm:text-base">
          {desc}
        </p>
      </div>
      <div>{children}</div>
    </div>
  );
}

function QuickLink({
  href,
  icon,
  label,
  desc,
  external,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  desc: string;
  external?: boolean;
}) {
  const content = (
    <div className="group flex h-full flex-col justify-between bg-bg-elevated p-5 sm:p-8 transition-colors hover:bg-bg-card">
      <div className="text-text-muted transition-colors group-hover:text-accent">
        {icon}
      </div>
      <div className="mt-8 sm:mt-10">
        <span className="font-display block text-base font-semibold tracking-wide text-text sm:text-lg sm:tracking-wide-label">
          {label}
        </span>
        <span className="mt-1 block text-xs text-text-faint">{desc}</span>
      </div>
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link href={href}>{content}</Link>;
}
