import { after } from "next/server";
import { Resend } from "resend";
import { senderEmail } from "@/lib/data";
import { getDb } from "@/lib/db";
import type { Lang } from "@/lib/i18n";
import { splitConcerts } from "@/lib/shows";
import { buildWelcomeEmail } from "@/lib/welcome-email";

// Id of the "Novedades" segment in Resend, the list Broadcasts are sent to.
export const NEWS_SEGMENT_ID = "1af77364-3558-47ed-893c-c0ce8f3eae04";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL_PATTERN.test(email) ? email : null;
}

// Throws if the address can't be stored. The Resend steps run after the
// response and only log on failure: the database is the source of truth.
export async function addSubscriber(email: string, lang: Lang) {
  const sql = getDb();
  const inserted = await sql`
    INSERT INTO subscribers (email, lang)
    VALUES (${email}, ${lang})
    ON CONFLICT (email) DO NOTHING
    RETURNING id
  `;
  // Already on the list: don't send the welcome email twice.
  if (inserted.length === 0) return;

  after(() => Promise.all([addToNewsList(email), sendWelcome(email, lang)]));
}

async function addToNewsList(email: string) {
  // Separate key: RESEND_API_KEY can only send emails.
  const apiKey = process.env.RESEND_CONTACTS_API_KEY;
  if (!apiKey || !NEWS_SEGMENT_ID) {
    console.error("Resend contact list is not configured.");
    return;
  }
  try {
    const { error } = await new Resend(apiKey).contacts.create({
      email,
      segments: [{ id: NEWS_SEGMENT_ID }],
    });
    if (error) console.error("Resend contact creation failed:", error);
  } catch (err) {
    console.error("Resend contact creation failed:", err);
  }
}

async function sendWelcome(email: string, lang: Lang) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return;
  }
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: senderEmail,
      to: email,
      ...buildWelcomeEmail(lang, splitConcerts().upcoming[0]),
    });
    if (error) console.error("Welcome email failed:", error);
  } catch (err) {
    console.error("Welcome email failed:", err);
  }
}
