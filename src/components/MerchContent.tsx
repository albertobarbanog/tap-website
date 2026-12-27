"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { socialLinks } from "@/lib/data";
import {
  merchAvailable,
  products,
  storeCatalogUrl,
  storeUrl,
  type MerchKind,
} from "@/lib/merch";

const KINDS: MerchKind[] = ["tee", "hoodie", "shorts", "cd"];

export default function MerchContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <header className="mb-16 text-center">
        <span className="text-sm tracking-wider-label text-text-muted">
          {t("merch.eyebrow")}
        </span>
        <h1 className="font-display mt-4 text-4xl tracking-wide-label text-text sm:text-5xl">
          {t("merch.title")}
        </h1>
        {merchAvailable && (
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-text-muted">
            {t("merch.desc")}
          </p>
        )}
      </header>

      {merchAvailable ? <ProductList /> : <ComingSoon />}
    </div>
  );
}

function ComingSoon() {
  const { t } = useLanguage();
  const instagram = socialLinks.find((s) => s.icon === "instagram");

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center border border-line bg-bg-elevated px-6 py-16 text-center sm:px-12">
      <h2 className="font-display text-balance text-xl tracking-wide-label text-text sm:text-2xl">
        {t("merch.soonTitle")}
      </h2>
      <p className="mt-5 text-sm leading-relaxed text-text-muted">
        {t("merch.soonDesc")}
      </p>
      <a
        href={instagram?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 flex w-fit items-center gap-2 border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
      >
        <InstagramIcon size={14} /> {t("merch.soonCta")}
      </a>
    </div>
  );
}

function ProductList() {
  const { t } = useLanguage();

  return (
    <>
      <div className="flex flex-col gap-20">
        {KINDS.map((kind) => (
          <section key={kind}>
            <div className="mb-10 flex items-center gap-4">
              <h2 className="text-sm tracking-wider-label text-text-muted">
                {t(`merch.${kind}`)}
              </h2>
              <div className="h-px flex-1 bg-line" />
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {products
                .filter((p) => p.kind === kind)
                .map((p) => (
                  <li key={p.id}>
                    <a
                      href={`${storeUrl}/${p.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-bg-elevated">
                        <Image
                          src={`/images/merch/${p.id}.webp`}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 270px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                      <h3 className="mt-4 text-sm text-text transition-colors group-hover:text-accent">
                        {p.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-text-muted">
                        {/* The store lists these as starting prices. */}
                        {(kind === "tee" || kind === "hoodie") &&
                          `${t("merch.from")} `}
                        ${p.price}
                      </p>
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center gap-8 text-center">
        <a
          href={storeCatalogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-fit items-center gap-2 border border-text px-7 py-3 text-xs tracking-wide-label text-text transition-colors hover:border-accent hover:text-accent"
        >
          {t("merch.visitStore")} <ExternalLink size={13} />
        </a>
        <p className="max-w-md text-xs leading-relaxed text-text-faint">
          {t("merch.note")}
        </p>
      </div>
    </>
  );
}
