import { NextResponse } from "next/server";
import { draftAnnouncement } from "@/lib/announcements";

// Called once a day by Vercel Cron (see vercel.json).
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await draftAnnouncement();
    return NextResponse.json({ drafted: items.map((i) => i.key) });
  } catch (err) {
    console.error("Announcement draft failed:", err);
    return NextResponse.json({ error: "Draft failed" }, { status: 500 });
  }
}
