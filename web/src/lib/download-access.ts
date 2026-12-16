import { NextResponse } from "next/server";
import { getSettings } from "@/lib/app-settings";
import { getUserPlanId } from "@/lib/plans";
import { appBaseUrl } from "@/lib/email";
import { DOWNLOAD_LOCKED_CODE, downloadNeedsPlan, type DownloadKind } from "@/lib/download-gate";

/** Premium downloads are on and this account has no paid (or staff-granted) plan. */
export async function premiumDownloadsLocked(userId: string): Promise<boolean> {
  if (!(await getSettings()).product.premiumDownloads) return false;
  return (await getUserPlanId(userId)) === "none";
}

/**
 * The response for a download this account may not take, or null when it may.
 * A browser navigation (link, new tab) goes to the pricing page; a fetch gets 402 JSON.
 */
export async function downloadBlockedResponse(req: Request, userId: string, kind: DownloadKind, template?: string | null): Promise<NextResponse | null> {
  const { product } = await getSettings();
  if (!downloadNeedsPlan(product.premiumDownloads, kind, template)) return null;
  if ((await getUserPlanId(userId)) !== "none") return null;
  const navigation = req.headers.get("sec-fetch-dest") === "document" || (req.headers.get("accept") ?? "").includes("text/html");
  if (navigation) return NextResponse.redirect(`${appBaseUrl()}/pricing?download=1`, 303);
  return NextResponse.json(
    { error: "This download comes with any plan. The Classic template PDF is free.", code: DOWNLOAD_LOCKED_CODE },
    { status: 402 },
  );
}
