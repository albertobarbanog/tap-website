import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { siteUrl } from "@/lib/site";

const BAND = "The Antarctica Project";

type Text = Record<Lang, string>;
const pages = {
  "/": {
    title: null,
    description: {
      es: "The Antarctica Project — sitio oficial de la banda de metalcore progresivo. Conciertos, discografía, historia e integrantes.",
      en: "The Antarctica Project — official site of the progressive metalcore band from Santiago, Chile. Shows, discography, history and members.",
    },
  },
  "/conciertos": {
    title: { es: "Conciertos", en: "Shows" },
    description: {
      es: "Próximas fechas y shows de The Antarctica Project.",
      en: "Upcoming dates and shows by The Antarctica Project.",
    },
  },
  "/discografia": {
    title: { es: "Discografía", en: "Discography" },
    description: {
      es: "Álbumes, EPs, singles y colaboraciones de The Antarctica Project.",
      en: "Albums, EPs, singles and collaborations by The Antarctica Project.",
    },
  },
  "/banda/historia": {
    title: { es: "Historia", en: "History" },
    description: {
      es: "Biografía oficial de The Antarctica Project.",
      en: "Official biography of The Antarctica Project.",
    },
  },
  "/banda/miembros": {
    title: { es: "Miembros", en: "Members" },
    description: {
      es: "Integrantes de The Antarctica Project.",
      en: "The members of The Antarctica Project.",
    },
  },
  "/banda/galeria": {
    title: { es: "Galería", en: "Gallery" },
    description: {
      es: "Fotos de The Antarctica Project en vivo, en la sala de ensayo y en la calle.",
      en: "Photos of The Antarctica Project live, in the rehearsal room and on the street.",
    },
  },
  "/merch": {
    title: { es: "Merch", en: "Merch" },
    description: {
      es: "Merch oficial de The Antarctica Project.",
      en: "Official The Antarctica Project merch.",
    },
  },
  "/prensa": {
    title: { es: "Prensa", en: "Press" },
    description: {
      es: "Biografía, fotos, logos, videos y contacto de booking de The Antarctica Project para prensa y productoras.",
      en: "Bio, photos, logos, videos and booking contact of The Antarctica Project for press and promoters.",
    },
  },
  "/contacto": {
    title: { es: "Contacto", en: "Contact" },
    description: {
      es: "Contacto, booking y redes sociales de The Antarctica Project.",
      en: "Contact, booking and social media of The Antarctica Project.",
    },
  },
  "/encuesta": {
    title: { es: "Encuesta", en: "Survey" },
    description: {
      es: "Cuéntanos cómo escuchas a The Antarctica Project y qué te gustaría ver de la banda.",
      en: "Tell us how you listen to The Antarctica Project and what you'd like to see from the band.",
    },
  },
} satisfies Record<string, { title: Text | null; description: Text }>;

export type PagePath = keyof typeof pages;
export const pagePaths = Object.keys(pages) as PagePath[];

export function languageAlternates(path: string) {
  return {
    es: localePath(path, "es"),
    en: localePath(path, "en"),
    "x-default": localePath(path, "es"),
  };
}

export function buildMetadata({
  path,
  lang,
  title,
  description,
  image,
}: {
  path: string;
  lang: Lang;
  title?: string;
  description: string;
  image?: string;
}): Metadata {
  const fullTitle = title ? `${title} — ${BAND}` : BAND;
  const url = localePath(path, lang);

  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      siteName: BAND,
      locale: lang === "en" ? "en_US" : "es_CL",
      title: fullTitle,
      description,
      images: [
        image
          ? { url: image }
          : { url: "/images/og-cover.jpg", width: 1200, height: 630 },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image ?? "/images/og-cover.jpg"],
    },
  };
}

export function pageMetadata(path: PagePath, lang: Lang): Metadata {
  const { title, description } = pages[path];
  return buildMetadata({
    path,
    lang,
    title: title?.[lang],
    description: description[lang],
  });
}
