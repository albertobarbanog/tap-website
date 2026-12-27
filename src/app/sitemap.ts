import type { MetadataRoute } from "next";

import { releases } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/conciertos",
    "/discografia",
    "/banda/historia",
    "/banda/miembros",
    "/contacto",
    "/encuesta",
    ...releases.map((r) => `/discografia/${r.id}`),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
