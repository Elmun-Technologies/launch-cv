import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { premiumDownloadsLocked } from "@/lib/download-access";

/** Whether the signed-in account's premium downloads (other templates, Word) need a plan. */
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ locked: false });
  return NextResponse.json({ locked: await premiumDownloadsLocked(session.sub) }, { headers: { "Cache-Control": "private, no-store" } });
}
