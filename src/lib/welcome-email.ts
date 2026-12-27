import { bookingEmail, bandcampUrl, streamingLinks, youtubeUrl } from "@/lib/data";
import type { Concert } from "@/lib/data";
import { formatReleaseDate } from "@/lib/formatDate";
import type { Lang } from "@/lib/i18n";
import { emailButton, emailCard, emailLayout, escapeHtml } from "@/lib/email-layout";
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

export function buildWelcomeEmail(lang: Lang, show: Concert | undefined) {
  const c = copy[lang];
  const homeUrl = siteUrl + (lang === "en" ? "/en" : "");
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
    `${c.signoff}\nThe Antarctica Project\n${homeUrl}`,
    c.unsubscribe,
  ]
    .filter(Boolean)
    .join("\n\n");

  const html = emailLayout({
    lang,
    subject: c.subject,
    title: c.title,
    intro: c.intro,
    cards: show
      ? [
          emailCard({
            label: c.nextShow,
            title: showTitle!,
            details: showDetails!,
            button: show.ticketUrl && emailButton(c.tickets, show.ticketUrl),
          }),
        ]
      : [],
    closing: [
      `${c.listen}: ${links.map((l) => `<a href="${escapeHtml(l.href)}" style="color:#a9cfe0">${l.label}</a>`).join(" · ")}`,
      `${escapeHtml(c.signoff)}<br><a href="${homeUrl}" style="color:#f4f4f2;text-decoration:none">The Antarctica Project</a>`,
    ],
    footer: escapeHtml(c.unsubscribe),
  });

  return {
    subject: c.subject,
    text,
    html,
    replyTo: bookingEmail,
    headers: { "List-Unsubscribe": `<mailto:${bookingEmail}?subject=BAJA>` },
  };
}
