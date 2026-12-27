import localFont from "next/font/local";

// Kept in the repo so builds don't depend on Google Fonts being reachable.
const jost = localFont({
  src: "./Jost.woff2",
  weight: "300 600",
  variable: "--font-jost",
});

const inter = localFont({
  src: "./Inter.woff2",
  weight: "300 600",
  variable: "--font-inter",
});

const plexMono = localFont({
  src: [
    { path: "./IBMPlexMono-400.woff2", weight: "400" },
    { path: "./IBMPlexMono-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
});

export const fontVariables = `${jost.variable} ${inter.variable} ${plexMono.variable}`;
