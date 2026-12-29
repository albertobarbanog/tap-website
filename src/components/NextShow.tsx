"use client";

import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Ticket } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { googleCalendarUrl, icsPath } from "@/lib/calendar";
import type { Concert } from "@/lib/data";

function formatDate(iso: string, locale: string) {
  const d = new Date(`${iso}T12:00:00`);
  const day = d.toLocaleDateString(locale, { day: "2-digit" });
  const month = d.toLocaleDateString(locale, { month: "long" }).toUpperCase();
  const year = d.toLocaleDateString(locale, { year: "numeric" });
  return { day, month, year };
}

export default function NextShow({ concert }: { concert: Concert }) {
  const { lang, t } = useLanguage();
  const { day, month, year } = formatDate(
    concert.date,
    lang === "en" ? "en-US" : "es-CL",
  );

  return (
    <div className="@container border border-line bg-bg-elevated">
      <div
        className={`grid grid-cols-1 ${
          concert.image
            ? "sm:grid-cols-[160px_1fr_200px] @4xl:grid-cols-[220px_1fr_320px]"
            : "sm:grid-cols-[160px_1fr] @4xl:grid-cols-[220px_1fr]"
        }`}
      >
        <div className="flex flex-row items-center justify-center gap-2 border-b border-line px-6 py-8 sm:flex-col sm:gap-1 sm:border-b-0 sm:border-r sm:py-10">
          <span className="font-display text-4xl font-semibold text-text sm:text-5xl">
            {day}
          </span>
          <div className="flex flex-col sm:items-center">
            <span className="font-mono text-xs tracking-wide-label text-accent">
              {month}
            </span>
            <span className="font-mono text-xs text-text-faint">{year}</span>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6 px-8 py-10 @4xl:px-12">
          {concert.title && (
            <span className="font-display text-xl font-semibold tracking-wide-label text-text sm:text-2xl">
              {concert.title}
            </span>
          )}

          {concert.description && (
            <p className="text-sm leading-relaxed text-text-muted">
              {concert.description}
            </p>
          )}

          {concert.lineup && (
            <div className="flex flex-col gap-1.5">
              {concert.lineup.map((act) => {
                const isBand = act === "The Antarctica Project";
                return (
                  <span
                    key={act}
                    className={
                      isBand && !concert.title
                        ? "font-display text-xl font-semibold tracking-wide-label text-text sm:text-2xl"
                        : "text-sm text-text-muted"
                    }
                  >
                    {act}
                  </span>
                );
              })}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-2 text-sm text-text-muted">
              <MapPin size={14} className="text-text-faint" />
              {concert.venue}, {concert.city}
            </span>
            {concert.time && (
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <Clock size={14} className="text-text-faint" />
                {concert.time} hrs
              </span>
            )}
          </div>

          {concert.ticketUrl && (
            <a
              href={concert.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
            >
              <Ticket size={14} /> {t("conciertos.buyTickets")}
            </a>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text-muted">
            <span className="flex items-center gap-2">
              <CalendarPlus size={14} className="text-text-faint" />
              {t("calendar.add")}:
            </span>
            <a
              href={googleCalendarUrl(concert)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-opacity hover:opacity-75"
            >
              Google
            </a>
            <a
              href={icsPath(concert)}
              className="text-accent transition-opacity hover:opacity-75"
            >
              Apple / Outlook
            </a>
          </div>
        </div>

        {concert.image && (
          <a
            href={concert.image}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mb-8 block w-44 shrink-0 self-center overflow-hidden border border-line transition-colors hover:border-accent sm:m-0 sm:mr-8 sm:w-auto @4xl:my-8"
          >
            <Image
              src={concert.image}
              alt={concert.title ?? concert.venue}
              width={1000}
              height={1250}
              sizes="(min-width: 1024px) 290px, 200px"
              className="h-auto w-full"
            />
          </a>
        )}
      </div>
    </div>
  );
}
