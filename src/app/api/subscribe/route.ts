import { NextResponse } from "next/server";
import { addSubscriber, normalizeEmail } from "@/lib/subscribers";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // Honeypot: people never see this field, so only bots fill it in.
  if (body?.website) return NextResponse.json({ ok: true });

  const email = normalizeEmail(body?.email);
  if (!email) {
    return NextResponse.json({ error: "Email inválido." }, { status: 400 });
  }

  try {
    await addSubscriber(email, body.lang === "en" ? "en" : "es");
  } catch (err) {
    console.error("Subscriber DB insert failed:", err);
    return NextResponse.json(
      { error: "No se pudo guardar la suscripción." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
