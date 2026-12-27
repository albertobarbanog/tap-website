"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Lang } from "@/lib/i18n";
import { localePath, stripLocale } from "@/lib/locale";

const LANGS: { lang: Lang; name: string }[] = [
  { lang: "es", name: "Español" },
  { lang: "en", name: "English" },
];

export default function LanguageToggle() {
  const { lang: current } = useLanguage();
  const path = stripLocale(usePathname());

  return (
    <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide-label">
      {LANGS.map(({ lang, name }, i) => (
        <Fragment key={lang}>
          {i > 0 && <span className="text-text-faint">/</span>}
          <Link
            href={localePath(path, lang)}
            hrefLang={lang}
            lang={lang}
            aria-label={name}
            aria-current={lang === current ? "true" : undefined}
            className={
              lang === current
                ? "text-accent"
                : "text-text-faint transition-colors hover:text-text"
            }
          >
            {lang.toUpperCase()}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
