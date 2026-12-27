import type { Lang } from "@/lib/i18n";

// Spanish lives at the root and English under /en, with the same paths.
export function localePath(path: string, lang: Lang): string {
  if (lang === "es") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}
