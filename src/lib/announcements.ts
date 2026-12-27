import { Resend } from "resend";
import {
  bookingEmail,
  collaborations,
  latestVideo,
  releases,
  senderEmail,
} from "@/lib/data";
import { getDb } from "@/lib/db";
import { emailButton, emailCard, emailLayout } from "@/lib/email-layout";
import { formatReleaseDate } from "@/lib/formatDate";
import { splitConcerts, todayInChile } from "@/lib/shows";
import { siteUrl } from "@/lib/site";
import { NEWS_SEGMENT_ID } from "@/lib/subscribers";

const BROADCASTS_URL = "https://resend.com/broadcasts";

export type NewsItem = {
  key: string;
  label: string;
  title: string;
  details?: string;
  cta: string;
  url: string;
};

// Everything on the site that subscribers could be told about today.
export function currentNews(now: Date = new Date()): NewsItem[] {
  const today = todayInChile(now);
  return [
    ...splitConcerts(now).upcoming.map((c) => ({
      key: `show:${c.id}`,
      label: "Nuevo show",
      title: c.title ?? c.venue,
      details: [
        formatReleaseDate(c.date, "es"),
        c.time && `${c.time} hrs`,
        `${c.venue}, ${c.city}`,
      ]
        .filter(Boolean)
        .join(" · "),
      cta: c.ticketUrl ? "Comprar entradas" : "Ver detalles",
      url: c.ticketUrl ?? `${siteUrl}/conciertos`,
    })),
    // A release added ahead of time waits until its release date.
    ...releases
      .filter((r) => r.releaseDate <= today)
      .map((r) => ({
        key: `release:${r.id}`,
        label: "Nueva música",
        title: r.title,
        cta: "Escuchar",
        url: `${siteUrl}/discografia/${r.id}`,
      })),
    ...collaborations
      .filter((c) => c.releaseDate <= today)
      .map((c) => ({
        key: `collab:${c.id}`,
        label: "Nueva colaboración",
        title: `${c.title} (feat. ${c.feat})`,
        details: c.album ? `${c.artist} · ${c.album}` : c.artist,
        cta: "Escuchar",
        url: `${siteUrl}/discografia#colaboraciones`,
      })),
    {
      key: `video:${latestVideo.url}`,
      label: "Nuevo video",
      title: latestVideo.title,
      cta: "Ver video",
      url: latestVideo.url,
    },
  ];
}

export function buildAnnouncement(items: NewsItem[]) {
  const subject =
    items.length === 1
      ? `${items[0].label}: ${items[0].title}`
      : "Novedades de The Antarctica Project";
  const title = items.length === 1 ? items[0].label : "Tenemos novedades";
  const intro = "Esto es lo nuevo de The Antarctica Project.";

  return {
    subject,
    html: emailLayout({
      lang: "es",
      subject,
      title,
      intro,
      cards: items.map((i) =>
        emailCard({ ...i, button: emailButton(i.cta, i.url) }),
      ),
      closing: [
        `Un abrazo,<br><a href="${siteUrl}" style="color:#f4f4f2;text-decoration:none">The Antarctica Project</a>`,
      ],
      footer:
        '<a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#8a8a8a">Darme de baja</a>',
    }),
    text: [
      title,
      intro,
      ...items.map((i) =>
        [`${i.label}: ${i.title}`, i.details, `${i.cta}: ${i.url}`]
          .filter(Boolean)
          .join("\n"),
      ),
      `Un abrazo,\nThe Antarctica Project\n${siteUrl}`,
      "Darme de baja: {{{RESEND_UNSUBSCRIBE_URL}}}",
    ].join("\n\n"),
  };
}

// Leaves a draft in Resend for the band to review. Never sends to subscribers.
export async function draftAnnouncement(): Promise<NewsItem[]> {
  const contactsKey = process.env.RESEND_CONTACTS_API_KEY;
  const sendKey = process.env.RESEND_API_KEY;
  if (!contactsKey || !sendKey) throw new Error("Resend is not configured.");

  const news = currentNews();
  const sql = getDb();
  // Claim items first: Vercel may run the same cron twice, and only one run
  // gets each key back.
  const claimed = await sql`
    INSERT INTO announcements (key)
    SELECT unnest(${news.map((i) => i.key)}::text[])
    ON CONFLICT (key) DO NOTHING
    RETURNING key
  `;
  const keys = claimed.map((row) => String(row.key));
  const items = news.filter((i) => keys.includes(i.key));
  if (items.length === 0) return [];

  try {
    const { error } = await new Resend(contactsKey).broadcasts.create({
      name: `Novedades ${todayInChile()}`,
      segmentId: NEWS_SEGMENT_ID,
      from: senderEmail,
      replyTo: bookingEmail,
      ...buildAnnouncement(items),
    });
    if (error) throw new Error(`Broadcast draft failed: ${error.message}`);
  } catch (err) {
    // Release the claim so tomorrow's run tries again.
    await sql`DELETE FROM announcements WHERE key = ANY(${keys}::text[])`;
    throw err;
  }

  const { error } = await new Resend(sendKey).emails.send({
    from: senderEmail,
    to: bookingEmail,
    subject: "Hay un anuncio listo para revisar",
    text: [
      "El sitio detectó novedades y dejó un borrador en Resend:",
      items
        .map((i) => `• ${i.label}: ${i.title}${i.details ? ` (${i.details})` : ""}`)
        .join("\n"),
      `Revísalo y envíalo desde aquí: ${BROADCASTS_URL}`,
      "No se le enviará a nadie hasta que lo apruebes.",
    ].join("\n\n"),
  });
  if (error) throw new Error(`Draft created, notice failed: ${error.message}`);

  return items;
}
