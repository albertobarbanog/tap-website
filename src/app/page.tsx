import HomeContent from "@/components/HomeContent";
import { getBandaPhotos } from "@/lib/banda-photos";
import JsonLd from "@/components/JsonLd";
import { releases } from "@/lib/data";
import { splitConcerts } from "@/lib/shows";
import { bandJsonLd } from "@/lib/structured-data";

// Re-render hourly so a show stops being "next" once it has passed.
export const revalidate = 3600;

export default function Home() {
  const latest = [...releases].sort((a, b) =>
    b.releaseDate.localeCompare(a.releaseDate),
  )[0];
  const nextShow = splitConcerts().upcoming[0];
  const bandaPhotos = getBandaPhotos();

  return (
    <>
      <JsonLd data={bandJsonLd()} />
      <HomeContent
        latest={latest}
        nextShow={nextShow}
        bandaPhotos={bandaPhotos}
      />
    </>
  );
}
