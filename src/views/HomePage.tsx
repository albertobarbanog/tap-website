import HomeContent from "@/components/HomeContent";
import JsonLd from "@/components/JsonLd";
import { getBandaPhotos } from "@/lib/banda-photos";
import { releases } from "@/lib/data";
import { splitConcerts } from "@/lib/shows";
import { bandJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  const latest = [...releases].sort((a, b) =>
    b.releaseDate.localeCompare(a.releaseDate),
  )[0];

  return (
    <>
      <JsonLd data={bandJsonLd()} />
      <HomeContent
        latest={latest}
        nextShow={splitConcerts().upcoming[0]}
        bandaPhotos={getBandaPhotos()}
      />
    </>
  );
}
