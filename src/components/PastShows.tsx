"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { formatReleaseDate } from "@/lib/formatDate";
import type { Concert } from "@/lib/data";

export default function PastShows({ concerts }: { concerts: Concert[] }) {
  const { t, lang } = useLanguage();

  return (
    <section className="mt-20">
      <div className="mb-8 flex items-center gap-4">
        <h2 className="text-sm tracking-wider-label text-text-muted">
          {t("conciertos.past")}
        </h2>
        <div className="h-px flex-1 bg-line" />
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {concerts.map((c) => (
          <li key={c.id} className="flex items-center gap-6 py-5">
            <div className="min-w-0 flex-1">
              <span className="font-mono text-xs text-text-faint">
                {formatReleaseDate(c.date, lang)}
              </span>
              <p className="font-display mt-1 text-lg font-semibold text-text">
                {c.title ?? c.venue}
              </p>
              <p className="mt-1 text-sm text-text-muted">
                {c.title ? `${c.venue}, ${c.city}` : c.city}
              </p>
              {c.lineup && (
                <p className="mt-1 text-sm text-text-faint">
                  {c.lineup.join(" · ")}
                </p>
              )}
            </div>
            {c.image && (
              <a
                href={c.image}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-20 shrink-0 border border-line transition-colors hover:border-accent"
              >
                <Image
                  src={c.image}
                  alt={`Flyer: ${c.title ?? c.venue}`}
                  width={1000}
                  height={1250}
                  sizes="80px"
                  className="h-auto w-full"
                />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
