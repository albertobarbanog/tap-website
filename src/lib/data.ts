export type TicketStatus = "disponible" | "pocas" | "agotado";

export type Concert = {
  id: string;
  date: string; // ISO
  time?: string; // HH:mm
  title?: string;
  description?: string;
  city: string;
  country: string;
  venue: string;
  lineup?: string[];
  status: TicketStatus;
  ticketUrl?: string;
  image?: string;
};

// Past shows stay here: pages split upcoming/past by date (see lib/shows.ts).
export const concerts: Concert[] = [
  {
    id: "epicentro-2026-08-01",
    date: "2026-08-01",
    time: "16:00",
    title: "El día que el amor dejó de salvarnos",
    city: "Santiago",
    country: "Chile",
    venue: "Epicentro",
    lineup: [
      "Gloomburst",
      "No Todo Está Perdido",
      "Unstable",
      "Hamadryas",
      "The Antarctica Project",
    ],
    status: "disponible",
    image: "/images/shows/epicentro-2026-08-01.jpg",
  },
  {
    id: "espacio-del-angel-2025-05-10",
    date: "2025-05-10",
    time: "17:00",
    title: "Fragments + The Antarctica Project",
    city: "Santiago",
    country: "Chile",
    venue: "Espacio del Ángel",
    lineup: ["Fragments", "The Antarctica Project", "Hanabi", "Hamadryas"],
    status: "disponible",
    image: "/images/shows/espacio-del-angel-2025-05-10.jpg",
  },
  {
    id: "teatro-cousino-2025-11-09",
    date: "2025-11-09",
    time: "15:00",
    title: "Welcome to Born in the End",
    city: "Santiago",
    country: "Chile",
    venue: "Teatro Cousiño",
    lineup: [
      "We Are The Monster",
      "Hanabi",
      "The Antarctica Project",
      "Misantry",
    ],
    status: "disponible",
    image: "/images/shows/teatro-cousino-2025-11-09.jpg",
  },
  {
    id: "crea-rock-2026-05-31",
    date: "2026-05-31",
    time: "17:00",
    title: "Modern Metal Sessions XIII",
    city: "Santiago",
    country: "Chile",
    venue: "Salas Crea Rock",
    lineup: [
      "Skalyvan",
      "Diametral",
      "The Antarctica Project",
      "Aurapolaris",
      "Los Puentes del Maule",
    ],
    status: "disponible",
    image: "/images/shows/crea-rock-2026-05-31.jpg",
  },
  {
    id: "espacio-cousino-2026-07-11",
    date: "2026-07-11",
    time: "19:00",
    title: "Made of Chaos Festival III",
    city: "Santiago",
    country: "Chile",
    venue: "Espacio Cousiño",
    lineup: [
      "Defragment",
      "The Antarctica Project",
      "Hollow Humanity",
      "Sikario",
      "Impacto Siniestro",
    ],
    status: "disponible",
    image: "/images/shows/espacio-cousino-2026-07-11.jpg",
  },
  {
    id: "club-ambar-2026-08-28",
    date: "2026-08-28",
    time: "20:00",
    city: "Santiago",
    country: "Chile",
    venue: "Club Ámbar",
    lineup: ["Without the Sun", "The Antarctica Project", "Minerva"],
    status: "disponible",
    image: "/images/shows/club-ambar-2026-08-28.jpg",
  },
  {
    id: "bandera-1001-2026-12-18",
    date: "2026-12-18",
    time: "17:00",
    title: "The Antártica Project en Concepción",
    city: "Concepción",
    country: "Chile",
    venue: "Bandera 1001",
    description:
      "Conce Core y Bandera 1001 presentan por primera vez en Concepción a The Antártica Project este 18 de Diciembre junto a los invitados locales: Sheut, Luxvanta y Unstable.",
    status: "disponible",
    ticketUrl: "https://portaldisc.com/evento/concecoreantarticabandera1001",
    image: "/images/shows/concecore-concepcion-2026-12-18.jpg",
  },
  {
    id: "sala-rbx-2027-01-16",
    date: "2027-01-16",
    time: "19:30",
    title: "Hvnvbi + The Antarctica Project (+18)",
    city: "Santiago",
    country: "Chile",
    venue: "Sala RBX",
    description: "HVNVBI + THE ANTARCTICA PROJECT en Sala RBX.",
    status: "disponible",
    ticketUrl: "https://www.passline.com/eventos/hvnvbi",
    image: "/images/shows/hvnvbi-rbx-2027-01-16.jpg",
  },
];

export type PlatformIcon =
  | "spotify"
  | "appleMusic"
  | "tidal"
  | "bandcamp"
  | "facebook"
  | "instagram"
  | "x"
  | "tiktok"
  | "youtube";

export type PlatformLink = {
  label: string;
  href: string;
  icon: PlatformIcon;
};

export const bandcampUrl = "https://theantarcticaproject.bandcamp.com/";
export const youtubeUrl = "https://www.youtube.com/@TheAntarcticaProject";
export const spotifyPlaylistId = "2p0tg4Xiq6Orf53Hs1EAvy";
export const youtubePlaylistId = "PLEgm5x69ka_xD3yw8Ke-w35psc75rwKQh";
export const epkUrl = "/press/the-antarctica-project-epk.pdf";
export const paypalUrl = "https://paypal.me/theantarcticaproject";

export const streamingLinks: PlatformLink[] = [
  {
    label: "Spotify",
    href: "https://open.spotify.com/intl-es/artist/4DDrHTmwLmDFgv8CoobPjr",
    icon: "spotify",
  },
  {
    label: "Apple Music",
    href: "https://music.apple.com/cl/artist/the-antarctica-project/1250667517",
    icon: "appleMusic",
  },
  {
    label: "Tidal",
    href: "https://tidal.com/artist/8860486",
    icon: "tidal",
  },
  {
    label: "Bandcamp",
    href: bandcampUrl,
    icon: "bandcamp",
  },
];

export const socialLinks: PlatformLink[] = [
  {
    label: "YouTube",
    href: youtubeUrl,
    icon: "youtube",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/theantarcticaproject",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/theantarcticaproject/",
    icon: "instagram",
  },
  {
    label: "X",
    href: "https://x.com/antarcticaproj",
    icon: "x",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@theantarcticaproject",
    icon: "tiktok",
  },
];

export const platformLinks: PlatformLink[] = [...streamingLinks, ...socialLinks];

// Fallback for the few releases without a known page on a platform.
const artistLinks = {
  spotify: streamingLinks[0].href,
  appleMusic: streamingLinks[1].href,
  tidal: streamingLinks[2].href,
};

export type ReleaseLinks = {
  spotify?: string;
  appleMusic?: string;
  tidal?: string;
};

export type Release = {
  id: string;
  title: string;
  year: number;
  releaseDate: string; // ISO YYYY-MM-DD
  type: "Álbum" | "EP" | "Single";
  edition?: "instrumental";
  feat?: string;
  tracklist: string[];
  cover: {
    seed: number;
    label: string;
  };
  coverUrl?: string;
  bandcampUrl: string;
  links: ReleaseLinks;
};

export const releases: Release[] = [
  {
    id: "transmute",
    title: "Transmute",
    year: 2018,
    releaseDate: "2018-01-05",
    type: "Álbum",
    tracklist: [
      "Arche (02:58)",
      "Illuminate (04:39)",
      "Hohenheim (04:25)",
      "Timebreaker (04:33)",
      "Transmute (04:19)",
      "Okabe (04:58)",
      "Asymmetric Equilibrium (03:07)",
      "Adamant (04:05)",
      "Kiseijū (04:38)",
    ],
    cover: { seed: 1, label: "TRANSMUTE" },
    coverUrl: "https://f4.bcbits.com/img/a1734802841_10.jpg",
    bandcampUrl: "https://theantarcticaproject.bandcamp.com/album/transmute",
    links: {
      spotify: "https://open.spotify.com/album/4Yb16fv0KNtgMsx8rZsv7M",
      appleMusic: "https://music.apple.com/cl/album/1486503449",
      tidal: "https://tidal.com/album/121853463",
    },
  },
  {
    id: "transmute-instrumental",
    title: "Transmute (Instrumental Edition)",
    year: 2019,
    releaseDate: "2019-01-05",
    type: "Álbum",
    tracklist: [
      "Arche (Instrumental) (02:58)",
      "Illuminate (Instrumental) (04:39)",
      "Hohenheim (Instrumental) (04:25)",
      "Timebreaker (Instrumental) (04:33)",
      "Transmute (Instrumental) (04:19)",
      "Okabe (Instrumental) (04:58)",
      "Asymmetric Equilibrium (Instrumental) (03:07)",
      "Adamant (Instrumental) (04:05)",
      "Kiseijū (Instrumental) (04:38)",
    ],
    cover: { seed: 2, label: "TRANSMUTE" },
    coverUrl: "https://f4.bcbits.com/img/a2976198030_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/album/transmute-instrumental",
    links: {
      spotify: "https://open.spotify.com/album/7ba3oIrc71joMzLso1D3yN",
      appleMusic: "https://music.apple.com/cl/album/1686823503",
      tidal: "https://tidal.com/album/293705933",
    },
  },
  {
    id: "chromatic-skies",
    title: "Chromatic Skies",
    year: 2024,
    releaseDate: "2024-06-06",
    type: "EP",
    tracklist: [
      "An Endless Journey (05:48)",
      "Gemhunter (05:14)",
      "Heavenly Delusion (05:47)",
      "Memories in Monochrome (05:37)",
    ],
    cover: { seed: 3, label: "CHROMATIC SKIES" },
    coverUrl: "https://f4.bcbits.com/img/a0393496470_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/album/chromatic-skies",
    links: {
      spotify: "https://open.spotify.com/album/1lL7g1ktZzHOWbqfRtdt9L",
      appleMusic: "https://music.apple.com/cl/album/1747428861",
      tidal: "https://tidal.com/album/364097601",
    },
  },
  {
    id: "aim",
    title: "AIM",
    year: 2020,
    releaseDate: "2020-04-10",
    type: "EP",
    tracklist: [
      "La Flamme (04:30)",
      "Gemini (05:34)",
      "Animism (03:39)",
      "Silvercord (05:34)",
      "Library of Babel (feat. Joel Holmqvist of Aviana) (05:24)",
    ],
    cover: { seed: 4, label: "AIM" },
    coverUrl: "https://f4.bcbits.com/img/a2062986318_10.jpg",
    bandcampUrl: "https://theantarcticaproject.bandcamp.com/album/aim",
    links: {
      spotify: "https://open.spotify.com/album/6uZ3pBg73X57Zp4Be8X3OP",
      appleMusic: "https://music.apple.com/cl/album/1508939067",
      tidal: "https://tidal.com/album/137947144",
    },
  },
  {
    id: "aim-instrumental",
    title: "AIM (Instrumental Edition)",
    year: 2021,
    releaseDate: "2021-04-15",
    type: "EP",
    tracklist: [
      "La Flamme (Instrumental) (04:30)",
      "Gemini (Instrumental) (05:34)",
      "Animism (Instrumental) (03:39)",
      "Silvercord (Instrumental) (05:34)",
      "Library of Babel (Instrumental) (05:24)",
    ],
    cover: { seed: 5, label: "AIM" },
    coverUrl: "https://f4.bcbits.com/img/a1263728418_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/album/aim-instrumental-edition",
    links: {
      spotify: "https://open.spotify.com/album/6uUv8gu7Xj182l9IYJlBMx",
      appleMusic: "https://music.apple.com/cl/album/1562871386",
      tidal: "https://tidal.com/album/180467726",
    },
  },
  {
    id: "columbian-necktie-iktpq-cover",
    title: "Your Shirt Would Look Better With A Columbian Necktie (IKTPQ Cover)",
    year: 2026,
    releaseDate: "2026-10-28",
    type: "Single",
    tracklist: [
      "Your Shirt Would Look Better With A Columbian Necktie (IKTPQ Cover) (03:51)",
    ],
    cover: { seed: 13, label: "COLUMBIAN NECKTIE" },
    coverUrl: "/images/releases/columbian-necktie-iktpq-cover.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/your-shirt-would-look-better-with-a-columbian-necktie-iktpq-cover",
    links: {
      spotify: "https://open.spotify.com/album/0InKtqOUDaYaTKh9BxoQk9",
      appleMusic: "https://music.apple.com/cl/album/6826037530",
      tidal: "https://tidal.com/album/572386958",
    },
  },
  {
    id: "chrono-reverie",
    title: "Chrono Reverie",
    year: 2026,
    releaseDate: "2026-03-27",
    type: "Single",
    tracklist: ["Sync01 (01:35)", "Chrono Reverie (04:31)"],
    cover: { seed: 6, label: "CHRONO REVERIE" },
    coverUrl: "https://f4.bcbits.com/img/a3567732241_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/chrono-reverie",
    links: {
      spotify: "https://open.spotify.com/album/5idIz0YWBLYAcMZIGS7leQ",
      appleMusic: "https://music.apple.com/cl/album/1886898486",
      tidal: "https://tidal.com/album/508717299",
    },
  },
  {
    id: "my-endless-journey",
    title: "My Endless Journey",
    year: 2025,
    releaseDate: "2025-11-20",
    type: "Single",
    tracklist: ["My Endless Journey (04:26)"],
    cover: { seed: 7, label: "MY ENDLESS JOURNEY" },
    coverUrl: "https://f4.bcbits.com/img/a1601793616_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/my-endless-journey",
    links: {
      spotify: "https://open.spotify.com/album/7DotwfknL0UFLufl9HQg9T",
      appleMusic: "https://music.apple.com/cl/album/1854261045",
      tidal: "https://tidal.com/album/473947386",
    },
  },
  {
    id: "owari",
    title: "Owari",
    feat: "Destinos & José Ramírez",
    year: 2023,
    releaseDate: "2023-02-10",
    type: "Single",
    tracklist: [
      "Owari (feat. Destinos & José Ramírez) (05:19)",
      "Owari (Instrumental) [feat. Destinos] (05:19)",
    ],
    cover: { seed: 8, label: "OWARI" },
    coverUrl: "https://f4.bcbits.com/img/a3260950672_10.jpg",
    bandcampUrl: "https://theantarcticaproject.bandcamp.com/album/owari",
    links: {
      spotify: "https://open.spotify.com/album/5AoE7ZxeOeBS8EHMf0xETv",
      appleMusic: "https://music.apple.com/cl/album/1677821733",
      tidal: "https://tidal.com/album/282447186",
    },
  },
  {
    id: "faceshifters",
    title: "Faceshifters",
    year: 2021,
    releaseDate: "2021-06-04",
    type: "Single",
    tracklist: ["Faceshifters (04:40)", "Faceshifters (Instrumental) (04:40)"],
    cover: { seed: 9, label: "FACESHIFTERS" },
    coverUrl: "https://f4.bcbits.com/img/a4045472061_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/faceshifters",
    links: {
      spotify: "https://open.spotify.com/album/5jIaLEktCtHT4SyejL1eCQ",
      appleMusic: "https://music.apple.com/cl/album/1569880655",
      tidal: "https://tidal.com/album/185847115",
    },
  },
  {
    id: "ominous-valley-instrumental-single",
    title: "Ominous Valley (Instrumental Edition)",
    year: 2019,
    releaseDate: "2019-06-09",
    type: "Single",
    tracklist: ["Ominous Valley (Instrumental) (04:42)"],
    cover: { seed: 12, label: "OMINOUS VALLEY" },
    coverUrl: "https://f4.bcbits.com/img/a2982072274_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/ominous-valley-instrumental",
    links: {
      spotify: artistLinks.spotify,
      appleMusic: "https://music.apple.com/cl/album/1686827773",
      tidal: "https://tidal.com/album/293710410",
    },
  },
  {
    id: "ominous-valley-single",
    title: "Ominous Valley",
    year: 2018,
    releaseDate: "2018-12-16",
    type: "Single",
    tracklist: ["Ominous Valley (04:42)"],
    cover: { seed: 11, label: "OMINOUS VALLEY" },
    coverUrl: "https://f4.bcbits.com/img/a2136816651_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/ominous-valley",
    links: {
      spotify: "https://open.spotify.com/album/3fJ2E7LOfSFpIb4hdYgyGO",
      appleMusic: "https://music.apple.com/cl/album/1686823433",
      tidal: artistLinks.tidal,
    },
  },
  {
    id: "timebreaker",
    title: "Timebreaker",
    year: 2017,
    releaseDate: "2017-06-22",
    type: "Single",
    tracklist: ["Timebreaker (04:05)"],
    cover: { seed: 10, label: "TIMEBREAKER" },
    coverUrl: "https://f4.bcbits.com/img/a3990258527_10.jpg",
    bandcampUrl:
      "https://theantarcticaproject.bandcamp.com/track/timebreaker",
    links: {
      spotify: artistLinks.spotify,
      appleMusic: "https://music.apple.com/cl/album/1562603396",
      tidal: artistLinks.tidal,
    },
  },
];

// Songs released by other bands that feature us. Newest first.
export type Collaboration = {
  id: string;
  title: string;
  artist: string;
  feat: string;
  album?: string;
  releaseDate: string; // ISO YYYY-MM-DD
  youtubeId: string;
  links: ReleaseLinks;
};

export const collaborations: Collaboration[] = [
  {
    id: "irreversible",
    title: "Irreversible",
    artist: "Don't Fall Back",
    feat: "João Riveros",
    releaseDate: "2026-07-29",
    youtubeId: "awV5i0a4GI0",
    links: {
      spotify: "https://open.spotify.com/track/3okuNPlxRdCU9exSvb9igl",
      appleMusic:
        "https://music.apple.com/cl/album/irreversible/6795143218?i=6795143224",
      tidal: "https://tidal.com/album/546386636",
    },
  },
  {
    id: "animal",
    title: "Animal",
    artist: "Eforos",
    feat: "The Antarctica Project",
    album: "Inmersión",
    releaseDate: "2026-05-03",
    youtubeId: "G08vJelDOFw",
    links: {
      spotify: "https://open.spotify.com/track/39gPWNweZ5ape2212NFmak",
      appleMusic:
        "https://music.apple.com/cl/album/animal-feat-the-antarctica-project/6779791148?i=6779791154",
      tidal: "https://tidal.com/album/533125822",
    },
  },
];

export type Member = {
  id: string;
  name: string;
  role: string;
  photo: string;
  instagram: string;
};

export const members: Member[] = [
  {
    id: "joao-riveros",
    name: "João Riveros",
    role: "Voz",
    photo: "/images/members/member-3.jpg",
    instagram: "https://www.instagram.com/joaoriverosr/",
  },
  {
    id: "alberto-barbano",
    name: "Alberto Barbano",
    role: "Guitarra",
    photo: "/images/members/member-1.jpg",
    instagram: "https://www.instagram.com/albertobarbano/",
  },
  {
    id: "felipe-cuevas",
    name: "Felipe Cuevas",
    role: "Guitarra",
    photo: "/images/members/member-2.jpg",
    instagram: "https://www.instagram.com/destinos1990/",
  },
  {
    id: "gustavo-plaza",
    name: "Gustavo Plaza",
    role: "Bajo",
    photo: "/images/members/member-5.jpg",
    instagram: "https://www.instagram.com/gustavoplazam/",
  },
  {
    id: "andres-olivares",
    name: "Andrés Olivares",
    role: "Batería",
    photo: "/images/members/member-4.jpg",
    instagram: "https://www.instagram.com/ndrms_/",
  },
];

export const bookingEmail = "theantarcticaprojectinfo@gmail.com";
// Must belong to the domain verified in Resend.
export const senderEmail =
  "The Antarctica Project <hola@novedades.theantarcticaproject.com>";

// Shown to press and promoters.
export const liveVideo = {
  title: "The Antarctica Project - Live at Epicentro",
  url: "https://www.youtube.com/watch?v=P7E5Yb9GJ0g",
};

// Changing this also drafts an announcement for subscribers.
export const latestVideo = {
  title: "The Antarctica Project — Chrono Reverie | Official Music Video",
  url: "https://www.youtube.com/watch?v=Dz6wGePMQKM",
};
