import { bookingEmail, bandcampUrl, streamingLinks, youtubeUrl } from "@/lib/data";
import type { Concert } from "@/lib/data";
import { formatReleaseDate } from "@/lib/formatDate";
import type { Lang } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const copy = {
  es: {
    subject: "Ya estás en la lista de The Antarctica Project",
    title: "Gracias por sumarte",
    intro:
      "Desde ahora vas a recibir por email nuestros próximos shows y lanzamientos. Nada más que eso.",
    nextShow: "Próximo show",
    tickets: "Comprar entradas",
    listen: "Escúchanos",
    signoff: "Nos vemos en vivo,",
    unsubscribe: "¿No quieres recibir más correos? Responde este mensaje con la palabra BAJA.",
  },
  en: {
    subject: "You're on The Antarctica Project's list",
    title: "Thanks for joining",
    intro:
      "From now on you'll hear about our upcoming shows and releases by email. Nothing else.",
    nextShow: "Next show",
    tickets: "Buy tickets",
    listen: "Listen",
    signoff: "See you at a show,",
    unsubscribe: "Don't want these emails? Reply to this message with the word UNSUBSCRIBE.",
  },
} as const;

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function buildWelcomeEmail(lang: Lang, show: Concert | undefined) {
  const c = copy[lang];
  const links = [
    { label: "Spotify", href: streamingLinks[0].href },
    { label: "YouTube", href: youtubeUrl },
    { label: "Bandcamp", href: bandcampUrl },
  ];
  const showTitle = show && (show.title ?? show.venue);
  const showDetails =
    show &&
    [
      formatReleaseDate(show.date, lang),
      show.time && `${show.time} hrs`,
      `${show.venue}, ${show.city}`,
    ]
      .filter(Boolean)
      .join(" · ");

  const text = [
    c.title,
    c.intro,
    show &&
      [
        `${c.nextShow}: ${showTitle}`,
        showDetails,
        show.ticketUrl && `${c.tickets}: ${show.ticketUrl}`,
      ]
        .filter(Boolean)
        .join("\n"),
    `${c.listen}:\n${links.map((l) => `${l.label}: ${l.href}`).join("\n")}`,
    `${c.signoff}\nThe Antarctica Project\n${siteUrl}`,
    c.unsubscribe,
  ]
    .filter(Boolean)
    .join("\n\n");

  const showHtml = show
    ? `<tr><td style="padding:24px;border:1px solid #2a2a2a;background:#0c0c0c">
<p style="margin:0 0 10px;font-size:12px;letter-spacing:2px;color:#9a9a9a">${c.nextShow}</p>
<p style="margin:0 0 8px;font-size:20px;font-weight:bold;color:#f4f4f2">${escapeHtml(showTitle!)}</p>
<p style="margin:0;font-size:14px;line-height:1.6;color:#b5b5b5">${escapeHtml(showDetails!)}</p>
${show.ticketUrl ? `<p style="margin:20px 0 0"><a href="${escapeHtml(show.ticketUrl)}" style="display:inline-block;padding:12px 24px;border:1px solid #f4f4f2;color:#f4f4f2;font-size:13px;letter-spacing:1px;text-decoration:none">${c.tickets}</a></p>` : ""}
</td></tr>`
    : "";

  const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(c.subject)}</title></head>
<body style="margin:0;background:#000000">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000"><tr><td align="center" style="padding:40px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;font-family:Helvetica,Arial,sans-serif">
<tr><td style="padding:0 0 32px;font-size:14px;letter-spacing:4px;color:#f4f4f2">THE ANTARCTICA PROJECT</td></tr>
<tr><td style="padding:0 0 28px"><h1 style="margin:0 0 14px;font-size:28px;color:#f4f4f2">${escapeHtml(c.title)}</h1>
<p style="margin:0;font-size:16px;line-height:1.6;color:#b5b5b5">${escapeHtml(c.intro)}</p></td></tr>
${showHtml}
<tr><td style="padding:28px 0 0;font-size:14px;line-height:1.8;color:#b5b5b5">${c.listen}: ${links.map((l) => `<a href="${escapeHtml(l.href)}" style="color:#a9cfe0">${l.label}</a>`).join(" · ")}</td></tr>
<tr><td style="padding:28px 0 0;font-size:14px;line-height:1.6;color:#b5b5b5">${escapeHtml(c.signoff)}<br><a href="${siteUrl}" style="color:#f4f4f2;text-decoration:none">The Antarctica Project</a></td></tr>
<tr><td style="padding:32px 0 0;font-size:12px;line-height:1.6;color:#8a8a8a">${escapeHtml(c.unsubscribe)}</td></tr>
</table></td></tr></table></body></html>`;

  return {
    subject: c.subject,
    text,
    html,
    replyTo: bookingEmail,
    headers: { "List-Unsubscribe": `<mailto:${bookingEmail}?subject=BAJA>` },
  };
}
