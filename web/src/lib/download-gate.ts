/**
 * Which resume downloads need a paid plan (pure: safe in client and server code).
 *
 * With Admin → Settings → Product → "Premium downloads" on (the default), a free
 * account downloads its resume as a PDF in the Classic template; the other
 * templates and the Word (.docx) file come with any paid plan. Off = every
 * download is free, as before 2026-12.
 */
import type { TemplateStyle } from "@/lib/resume-templates";

/** Templates a free account can download as a PDF. */
export const FREE_TEMPLATES: readonly TemplateStyle[] = ["classic"];

export type DownloadKind = "pdf" | "docx";

/** API error code for a download that needs a plan (HTTP 402). */
export const DOWNLOAD_LOCKED_CODE = "PREMIUM_DOWNLOAD";

export function isFreeTemplate(template: string | null | undefined): boolean {
  return (FREE_TEMPLATES as readonly string[]).includes(template ?? "classic");
}

/** True when this download needs a paid plan while premium downloads are on. */
export function downloadNeedsPlan(premiumDownloads: boolean, kind: DownloadKind, template?: string | null): boolean {
  if (!premiumDownloads) return false;
  if (kind === "docx") return true;
  return !isFreeTemplate(template);
}
