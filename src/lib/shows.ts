import { concerts, type Concert } from "@/lib/data";

const TIME_ZONE = "America/Santiago";

// en-CA formats dates as YYYY-MM-DD, directly comparable to Concert.date.
export function todayInChile(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

// A show stays "upcoming" through its whole day and becomes past at midnight
// in Chile. Pages using this need `revalidate` so the split stays current.
export function splitConcerts(now: Date = new Date()): {
  upcoming: Concert[];
  past: Concert[];
} {
  const today = todayInChile(now);
  const sorted = [...concerts].sort((a, b) => a.date.localeCompare(b.date));
  return {
    upcoming: sorted.filter((c) => c.date >= today),
    past: sorted.filter((c) => c.date < today).reverse(),
  };
}

// Chile switches between -03:00 and -04:00, so the offset depends on the date.
export function concertStartDate({ date, time }: Concert): string {
  if (!time) return date;
  const offset = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    timeZoneName: "longOffset",
  })
    .formatToParts(new Date(`${date}T${time}:00Z`))
    .find((p) => p.type === "timeZoneName")!
    .value.replace("GMT", "");
  return `${date}T${time}:00${offset}`;
}
