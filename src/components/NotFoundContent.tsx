"use client";

import Link from "@/components/LocalLink";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center sm:py-40">
      <span className="font-mono text-sm tracking-wide-label text-accent">
        404
      </span>
      <h1 className="font-display mt-4 text-balance text-3xl tracking-wide-label text-text sm:text-5xl">
        {t("notFound.title")}
      </h1>
      <p className="mt-6 text-sm text-text-muted">{t("notFound.desc")}</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
        >
          {t("notFound.home")}
        </Link>
        <Link
          href="/discografia"
          className="px-7 py-3 text-xs tracking-wide-label text-text-muted transition-colors hover:text-accent"
        >
          {t("nav.discography")}
        </Link>
      </div>
    </div>
  );
}
