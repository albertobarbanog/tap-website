import fs from "fs";
import path from "path";
import { imageSize } from "image-size";

// Reads whatever images live in /public/images/banda/ at build time,
// so dropping new files in that folder is enough to update the carousel.
export function getBandaPhotos(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "banda");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort()
      .map((f) => `/images/banda/${f}`);
  } catch {
    return [];
  }
}

export type BandaPhoto = { src: string; width: number; height: number };

export function getBandaPhotosWithSize(): BandaPhoto[] {
  return getBandaPhotos().map((src) => {
    const { width, height, orientation = 1 } = imageSize(
      fs.readFileSync(path.join(process.cwd(), "public", src)),
    );
    // EXIF orientations 5-8 are rotated 90°, so the browser swaps the sides.
    return orientation >= 5
      ? { src, width: height, height: width }
      : { src, width, height };
  });
}
