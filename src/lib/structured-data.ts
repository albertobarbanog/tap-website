import {
  members,
  platformLinks,
  type Concert,
  type Release,
  type TicketStatus,
} from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { concertStartDate } from "@/lib/shows";
import { siteUrl } from "@/lib/site";

const bandId = `${siteUrl}/#band`;
const bandRef = {
  "@type": "MusicGroup",
  "@id": bandId,
  name: "The Antarctica Project",
  url: siteUrl,
};

const availability: Record<TicketStatus, string> = {
  disponible: "https://schema.org/InStock",
  pocas: "https://schema.org/LimitedAvailability",
  agotado: "https://schema.org/SoldOut",
};

const absolute = (path: string) => new URL(path, siteUrl).toString();

export function bandJsonLd() {
  return {
    "@context": "https://schema.org",
    ...bandRef,
    genre: "Progressive metalcore",
    image: absolute("/images/og-cover.jpg"),
    logo: absolute("/images/logo-full.png"),
    foundingLocation: { "@type": "Place", name: "Santiago, Chile" },
    member: members.map((m) => ({
      "@type": "Person",
      name: m.name,
      sameAs: m.instagram,
    })),
    sameAs: platformLinks.map((p) => p.href),
  };
}

export function concertsJsonLd(concerts: Concert[], lang: Lang) {
  return concerts.map((c) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: c.title ?? `The Antarctica Project — ${c.venue}`,
    description: c.description,
    startDate: concertStartDate(c),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: c.image && [absolute(c.image)],
    url: absolute(localePath("/conciertos", lang)),
    location: {
      "@type": "MusicVenue",
      name: c.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: c.city,
        addressCountry: c.country,
      },
    },
    performer: bandRef,
    offers: c.ticketUrl && {
      "@type": "Offer",
      url: c.ticketUrl,
      availability: availability[c.status],
    },
  }));
}

export function releasesJsonLd(releases: Release[], lang: Lang) {
  const releaseType = {
    Álbum: "AlbumRelease",
    EP: "EPRelease",
    Single: "SingleRelease",
  } as const;

  return releases.map((r) => ({
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: r.title,
    datePublished: r.releaseDate,
    albumReleaseType: `https://schema.org/${releaseType[r.type]}`,
    numTracks: r.tracklist.length,
    image: r.coverUrl && absolute(r.coverUrl),
    url: absolute(localePath(`/discografia/${r.id}`, lang)),
    // Skip fallback links, which point to the artist and not the release.
    sameAs: [r.bandcampUrl, ...Object.values(r.links)].filter(
      (href) => !href.includes("/artist/"),
    ),
    byArtist: bandRef,
  }));
}
