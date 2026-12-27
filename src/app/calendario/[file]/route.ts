import { buildIcs } from "@/lib/calendar";
import { concerts } from "@/lib/data";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return concerts.map((c) => ({ file: `${c.id}.ics` }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/calendario/[file]">,
) {
  const { file } = await params;
  const concert = concerts.find((c) => `${c.id}.ics` === file);
  if (!concert) return new Response("Not found", { status: 404 });

  return new Response(buildIcs(concert), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
