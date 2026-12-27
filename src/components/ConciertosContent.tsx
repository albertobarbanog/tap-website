"use client";

import NextShow from "@/components/NextShow";
import PastShows from "@/components/PastShows";
import { useLanguage } from "@/context/LanguageContext";
import type { Concert } from "@/lib/data";

export default function ConciertosContent({
  upcoming,
  past,
}: {
  upcoming: Concert[];
  past: Concert[];
}) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <header className="mb-16 text-center">
        <span className="text-sm tracking-wider-label text-text-muted">
          {t("conciertos.eyebrow")}
        </span>
        <h1 className="font-display mt-4 text-4xl tracking-wide-label text-text sm:text-5xl">
          {t("conciertos.title")}
        </h1>
      </header>

      {upcoming.length > 0 ? (
        <div className="flex flex-col gap-6">
          {upcoming.map((c) => (
            <NextShow key={c.id} concert={c} />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-text-muted">
          {t("conciertos.empty")}
        </p>
      )}

      <p className="mt-12 text-center text-sm text-text-faint">
        {t("conciertos.footerNote")}
      </p>

      {past.length > 0 && <PastShows concerts={past} />}
    </div>
  );
}
