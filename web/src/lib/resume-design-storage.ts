import { TEMPLATE_SPECS, parseAccent, parseTemplate } from "@/lib/resume-templates";

/**
 * The editor remembers each resume's template (`lcv_tpl_<id>`) and accent color
 * (`lcv_accent_<id>`) in this browser. Browser-only; falls back to Classic.
 */
export function savedDesign(resumeId: string): { template: ReturnType<typeof parseTemplate>; accent: string | null } {
  let tpl: string | null = null;
  let accent: string | null = null;
  try {
    tpl = window.localStorage.getItem(`lcv_tpl_${resumeId}`);
    accent = window.localStorage.getItem(`lcv_accent_${resumeId}`);
  } catch {
    // storage blocked — defaults apply
  }
  return { template: parseTemplate(tpl), accent: parseAccent(accent) };
}

/** `template=…[&accent=…]` for the PDF and Word download routes. */
export function designQuery(template: string, accent: string | null): string {
  const t = parseTemplate(template);
  return `template=${t}${accent && TEMPLATE_SPECS[t].colorable ? `&accent=${encodeURIComponent(accent)}` : ""}`;
}
