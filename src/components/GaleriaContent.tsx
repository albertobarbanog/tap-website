"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";
import { useLanguage } from "@/context/LanguageContext";
import type { BandaPhoto } from "@/lib/banda-photos";

// Photos per row on larger screens; a 1 is a panoramic, edge-to-edge photo.
const ROW_PATTERN = [2, 3, 2, 1, 2, 2, 1];

type IndexedPhoto = BandaPhoto & { index: number };

function toRows(photos: IndexedPhoto[]): IndexedPhoto[][] {
  const rows: IndexedPhoto[][] = [];
  for (let i = 0, r = 0; i < photos.length; r++) {
    const size = ROW_PATTERN[r % ROW_PATTERN.length];
    rows.push(photos.slice(i, i + size));
    i += size;
  }
  return rows;
}

export default function GaleriaContent({ photos }: { photos: BandaPhoto[] }) {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // The newest photo (last file name) opens the page.
  const ordered = [...photos.slice(-1), ...photos.slice(0, -1)];
  const [cover, ...rest] = ordered.map((p, index) => ({ ...p, index }));

  const photoButton = (photo: IndexedPhoto, sizes: string) => (
    <button
      type="button"
      onClick={() => setOpenIndex(photo.index)}
      aria-label={`${t("galeria.open")} ${photo.index + 1} / ${ordered.length}`}
      className="group absolute inset-0 overflow-hidden bg-bg-elevated focus-visible:-outline-offset-4"
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
      />
    </button>
  );

  return (
    <div>
      <header className="relative h-[72svh] min-h-[420px] overflow-hidden bg-black sm:h-[86svh]">
        {cover && (
          <button
            type="button"
            onClick={() => setOpenIndex(0)}
            aria-label={`${t("galeria.open")} 1 / ${ordered.length}`}
            className="absolute inset-0 focus-visible:-outline-offset-4"
          >
            <Image
              src={cover.src}
              alt=""
              fill
              preload
              sizes="(max-aspect-ratio: 16/9) 155vh, 100vw"
              className="object-cover object-[92%_center] sm:object-center"
            />
          </button>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-10 sm:pb-14">
          <h1 className="font-display text-[clamp(2.25rem,11vw,8.5rem)] leading-none tracking-wide text-text">
            {t("galeria.title")}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text sm:text-base">
            {t("galeria.desc")}
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-2 py-2 sm:gap-3 sm:py-3">
        {toRows(rest).map((row) =>
          row.length === 1 ? (
            <div
              key={row[0].src}
              className="relative aspect-[3/2] w-full sm:aspect-[2/1]"
            >
              {photoButton(row[0], "100vw")}
            </div>
          ) : (
            <div
              key={row[0].src}
              className="flex flex-wrap gap-2 px-2 sm:flex-nowrap sm:gap-3 sm:px-3"
            >
              {row.map((photo, i) => {
                const ratio = photo.width / photo.height;
                // On phones a row of three shows its landscape photo alone and
                // pairs the other two; rows of two stack.
                const alone =
                  row.length === 2 || i === row.findIndex((p) => p.width > p.height);
                return (
                  <div
                    key={photo.src}
                    className={`relative sm:order-none sm:basis-0 ${
                      alone ? "basis-full" : "order-1 basis-0"
                    }`}
                    style={{ flexGrow: ratio, aspectRatio: ratio }}
                  >
                    {photoButton(
                      photo,
                      alone
                        ? "(max-width: 639px) 100vw, 50vw"
                        : "(max-width: 639px) 50vw, 33vw",
                    )}
                  </div>
                );
              })}
            </div>
          ),
        )}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={ordered.map((p) => p.src)}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </div>
  );
}
