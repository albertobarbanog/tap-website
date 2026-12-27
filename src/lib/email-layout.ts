import type { Lang } from "@/lib/i18n";

export const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const emailButton = (label: string, href: string) =>
  `<p style="margin:20px 0 0"><a href="${escapeHtml(href)}" style="display:inline-block;padding:12px 24px;border:1px solid #f4f4f2;color:#f4f4f2;font-size:13px;letter-spacing:1px;text-decoration:none">${escapeHtml(label)}</a></p>`;

export function emailCard({
  label,
  title,
  details,
  button,
}: {
  label: string;
  title: string;
  details?: string;
  button?: string;
}) {
  return `<tr><td style="padding:24px;border:1px solid #2a2a2a;background:#0c0c0c">
<p style="margin:0 0 10px;font-size:12px;letter-spacing:2px;color:#9a9a9a">${escapeHtml(label)}</p>
<p style="margin:0;font-size:20px;font-weight:bold;color:#f4f4f2">${escapeHtml(title)}</p>
${details ? `<p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#b5b5b5">${escapeHtml(details)}</p>` : ""}
${button ?? ""}
</td></tr>`;
}

// `title` and `intro` are plain text; `cards`, `closing` and `footer` are HTML.
export function emailLayout({
  lang,
  subject,
  title,
  intro,
  cards,
  closing,
  footer,
}: {
  lang: Lang;
  subject: string;
  title: string;
  intro: string;
  cards: string[];
  closing: string[];
  footer: string;
}) {
  const gap = '<tr><td style="height:16px;line-height:16px">&nbsp;</td></tr>';
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;background:#000000">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000"><tr><td align="center" style="padding:40px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;font-family:Helvetica,Arial,sans-serif">
<tr><td style="padding:0 0 32px;font-size:14px;letter-spacing:4px;color:#f4f4f2">THE ANTARCTICA PROJECT</td></tr>
<tr><td style="padding:0 0 28px"><h1 style="margin:0 0 14px;font-size:28px;color:#f4f4f2">${escapeHtml(title)}</h1>
<p style="margin:0;font-size:16px;line-height:1.6;color:#b5b5b5">${escapeHtml(intro)}</p></td></tr>
${cards.join(gap)}
${closing.map((c) => `<tr><td style="padding:28px 0 0;font-size:14px;line-height:1.8;color:#b5b5b5">${c}</td></tr>`).join("\n")}
<tr><td style="padding:32px 0 0;font-size:12px;line-height:1.6;color:#8a8a8a">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}
