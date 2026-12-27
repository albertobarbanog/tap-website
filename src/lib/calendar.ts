import type { Concert } from "@/lib/data";
import { concertStartDate } from "@/lib/shows";
import { siteUrl } from "@/lib/site";

// End times aren't announced, so events block this many hours.
const DURATION_HOURS = 4;

const compact = (iso: string) => iso.replace(/[-:]|\.\d{3}/g, "");

// "20270116T223000Z", or "20270116" when the show has no time yet.
function eventRange(concert: Concert): { start: string; end: string } {
  const start = new Date(concertStartDate(concert));
  const end = new Date(start);
  if (concert.time) end.setUTCHours(end.getUTCHours() + DURATION_HOURS);
  else end.setUTCDate(end.getUTCDate() + 1);

  const format = (d: Date) =>
    compact(concert.time ? d.toISOString() : d.toISOString().slice(0, 10));
  return { start: format(start), end: format(end) };
}

const eventTitle = (c: Concert) =>
  c.title ?? `The Antarctica Project — ${c.venue}`;
const eventPlace = (c: Concert) => `${c.venue}, ${c.city}, ${c.country}`;
const eventUrl = (c: Concert) => c.ticketUrl ?? `${siteUrl}/conciertos`;

export const icsPath = (concert: Concert) => `/calendario/${concert.id}.ics`;

export function googleCalendarUrl(concert: Concert): string {
  const { start, end } = eventRange(concert);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: eventTitle(concert),
    dates: `${start}/${end}`,
    location: eventPlace(concert),
    details: eventUrl(concert),
  })}`;
}

export function buildIcs(concert: Concert): string {
  const { start, end } = eventRange(concert);
  const value = concert.time ? "" : ";VALUE=DATE";
  const escape = (s: string) => s.replace(/[\\;,]/g, "\\$&");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Antarctica Project//Shows//ES",
    "BEGIN:VEVENT",
    `UID:${concert.id}@theantarcticaproject.com`,
    `DTSTAMP:${compact(new Date().toISOString())}`,
    `DTSTART${value}:${start}`,
    `DTEND${value}:${end}`,
    `SUMMARY:${escape(eventTitle(concert))}`,
    `LOCATION:${escape(eventPlace(concert))}`,
    `URL:${eventUrl(concert)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
