import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // Honeypot: people never see this field, so only bots fill it in.
  if (body?.website) return NextResponse.json({ ok: true });

  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Email inválido." }, { status: 400 });
  }
  const lang = body.lang === "en" ? "en" : "es";

  try {
    const sql = getDb();
    await sql`
      INSERT INTO subscribers (email, lang)
      VALUES (${email}, ${lang})
      ON CONFLICT (email) DO NOTHING
    `;
  } catch (err) {
    console.error("Subscriber DB insert failed:", err);
    return NextResponse.json(
      { error: "No se pudo guardar la suscripción." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
