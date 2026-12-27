// Extra content for each release page, by release id.
// Lyrics live in lyrics.ts.

type Role = { es: string; en: string };
export type Credit = { role: Role; name: string };

export type ReleaseDetails = {
  bandcampEmbed: `album=${number}` | `track=${number}`;
  youtubeId?: string;
  credits: Credit[];
};

const FULL_PRODUCTION: Role = {
  es: "Producción, grabación, mezcla y masterización",
  en: "Production, recording, mixing & mastering",
};
const CO_PRODUCTION: Role = {
  es: "Coproducción, grabación, mezcla y masterización",
  en: "Co-production, recording, mixing & mastering",
};
const MIX_MASTER: Role = {
  es: "Mezcla y masterización",
  en: "Mixing & mastering",
};
const ARTWORK: Role = { es: "Arte de portada", en: "Artwork" };
const ART_DESIGN: Role = { es: "Arte y diseño", en: "Art & design" };

const transmuteCredits: Credit[] = [
  { role: FULL_PRODUCTION, name: "Felipe Cuevas" },
  { role: ART_DESIGN, name: "Álvaro Muñoz" },
];

const aimCredits: Credit[] = [
  {
    role: { es: "Composición y producción", en: "Composition & production" },
    name: "The Antarctica Project",
  },
  { role: CO_PRODUCTION, name: "Felipe Cuevas (Estudio Arrebol)" },
  {
    role: { es: "Diseño y concepto de arte", en: "Design & art concept" },
    name: "Álvaro Muñoz",
  },
];

export const releaseDetails: Record<string, ReleaseDetails> = {
  transmute: {
    bandcampEmbed: "album=271090852",
    youtubeId: "3s0XgVPUphI",
    credits: transmuteCredits,
  },
  "transmute-instrumental": {
    bandcampEmbed: "album=2302514683",
    youtubeId: "AW9Kkyphdhk",
    credits: transmuteCredits,
  },
  "chromatic-skies": {
    bandcampEmbed: "album=1049950536",
    youtubeId: "mHM2PcnlQOI",
    credits: [
      {
        role: {
          es: "Composición, preproducción, grabación y edición",
          en: "Composition, pre-production, recording & editing",
        },
        name: "The Antarctica Project",
      },
      { role: { es: "Guitarras", en: "Guitars" }, name: "Alberto Barbano" },
      { role: { es: "Bajo", en: "Bass" }, name: "Gustavo Plaza" },
      {
        role: {
          es: "Producción, mezcla y masterización",
          en: "Production, mixing & mastering",
        },
        name: "Felipe Cuevas (Estudio Arrebol)",
      },
      {
        role: {
          es: "Fotografía, portada y videos para streaming",
          en: "Photography, cover art & streaming videos",
        },
        name: "Luis Alexander",
      },
      {
        role: { es: "Logo y diseño gráfico", en: "Logo & graphic design" },
        name: "Constanza Margarita",
      },
      {
        role: { es: "Modelo de las fotos", en: "Photo model" },
        name: "Javiera Carrasco",
      },
    ],
  },
  aim: {
    bandcampEmbed: "album=1570225865",
    youtubeId: "Ne3BWZoVAAM",
    credits: aimCredits,
  },
  "aim-instrumental": {
    bandcampEmbed: "album=3387185139",
    youtubeId: "0pUhYtLHZ6E",
    credits: aimCredits,
  },
  "columbian-necktie-iktpq-cover": {
    bandcampEmbed: "track=3146663592",
    youtubeId: "OJ1qWShl3j8",
    credits: [
      {
        role: { es: "Canción original", en: "Original song" },
        name: "I Killed The Prom Queen",
      },
      { role: MIX_MASTER, name: "Estudio Arrebol" },
      { role: { es: "Video", en: "Video" }, name: "Gprodd Audio" },
      { role: ARTWORK, name: "Cazagemas" },
    ],
  },
  "chrono-reverie": {
    bandcampEmbed: "track=2763351318",
    youtubeId: "Dz6wGePMQKM",
    credits: [
      {
        role: {
          es: "Grabación, mezcla y masterización",
          en: "Recording, mixing & mastering",
        },
        name: "Estudio Arrebol",
      },
    ],
  },
  "my-endless-journey": {
    bandcampEmbed: "track=2324050515",
    youtubeId: "SeknP4MPlo8",
    credits: [
      {
        role: {
          es: "Grabación, composición, letra y video",
          en: "Recording, composition, lyrics & video",
        },
        name: "The Antarctica Project",
      },
      { role: FULL_PRODUCTION, name: "Estudio Arrebol" },
      { role: ARTWORK, name: "Javier Meza" },
    ],
  },
  owari: {
    bandcampEmbed: "album=2245403280",
    youtubeId: "SsR10pnISc8",
    credits: [
      {
        role: { es: "Composición y arreglos", en: "Composition & arrangement" },
        name: "The Antarctica Project",
      },
      { role: FULL_PRODUCTION, name: "Felipe Cuevas (Estudio Arrebol)" },
      {
        role: {
          es: "Grabación y edición del video",
          en: "Video recording & editing",
        },
        name: "Gustavo Sandoval y Andrés Meza (Loud Visuals)",
      },
      { role: ARTWORK, name: "Javiera Carrasco (Cazagemas)" },
    ],
  },
  faceshifters: {
    bandcampEmbed: "track=2099117630",
    youtubeId: "ox2DIsZqvoI",
    credits: [{ role: MIX_MASTER, name: "Felipe Cuevas (Estudio Arrebol)" }],
  },
  "ominous-valley-instrumental-single": {
    bandcampEmbed: "track=2879591677",
    youtubeId: "Mxd2kyn48rk",
    credits: [{ role: FULL_PRODUCTION, name: "Estudio Arrebol" }],
  },
  "ominous-valley-single": {
    bandcampEmbed: "track=3200897140",
    youtubeId: "BegW_1IunC0",
    credits: [
      { role: FULL_PRODUCTION, name: "Felipe Cuevas (Estudio Arrebol)" },
      { role: ARTWORK, name: "Álvaro Muñoz" },
    ],
  },
  timebreaker: {
    bandcampEmbed: "track=3067087060",
    youtubeId: "OOEk5UQr3Xw",
    credits: [
      { role: FULL_PRODUCTION, name: "Felipe Cuevas" },
      {
        role: {
          es: "Concepto de arte, diseño y video",
          en: "Concept art, design & video",
        },
        name: "Álvaro Muñoz",
      },
    ],
  },
};
