import type { MetadataRoute } from "next";
import { releases } from "@/lib/data";
import { localePath } from "@/lib/locale";
import { languageAlternates, pagePaths } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pagePaths, ...releases.map((r) => `/discografia/${r.id}`)];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([k, v]) => [k, absolute(v)]),
    );
    return (["es", "en"] as const).map((lang) => ({
      url: absolute(localePath(path, lang)),
      lastModified: new Date(),
      alternates: { languages },
    }));
  });
}
