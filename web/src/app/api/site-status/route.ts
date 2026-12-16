import { NextResponse } from "next/server";
import { getSettings } from "@/lib/app-settings";

/**
 * Public, read-only site status for the maintenance banner (Admin → Settings →
 * Product), plus when the running build was made (and from which commit, when
 * the host passes it) so uptime checks can confirm the latest deploy is live.
 * Cached briefly at the edge.
 */
export async function GET() {
  const { product } = await getSettings();
  const banner = product.maintenanceBanner ? product.maintenanceMessage || "We're doing some maintenance. Some features may be briefly unavailable." : null;
  const build = { time: process.env.BUILD_TIME ?? null, commit: process.env.BUILD_COMMIT || null };
  return NextResponse.json({ banner, build }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=30, stale-while-revalidate=30" } });
}
