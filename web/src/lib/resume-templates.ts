/**
 * Export templates shared by the on-screen preview, the PDF renderer and the
 * Word export, so what the editor shows is what the file contains. Every
 * template is one reading column of real text with standard headings — the
 * layout ATS parsers read reliably. Templates differ in typography, header
 * treatment, where dates sit and density, never in reading order.
 */
export type TemplateStyle =
  | "classic"
  | "modern"
  | "minimal"
  | "executive"
  | "professional"
  | "bold"
  | "compact"
  | "timeline"
  | "harvard";

export const TEMPLATE_STYLES: TemplateStyle[] = [
  "classic",
  "modern",
  "professional",
  "bold",
  "timeline",
  "harvard",
  "executive",
  "minimal",
  "compact",
];

export type TemplateSpec = {
  label: string;
  /** Default accent: name and section heading colour. */
  accent: string;
  /** The user can pick another accent from ACCENT_COLORS. */
  colorable: boolean;
  /** Rule under section headings: the accent, a light tint of it, grey, or none. */
  rule: "accent" | "tint" | "grey" | null;
  serif: boolean;
  centered: boolean;
  /** Section headings in small caps style. */
  upper: boolean;
  /** plain = text only; band = accent block behind the name (white text); rule = thick accent line under the header. */
  header: "plain" | "band" | "rule";
  /** Where job and school dates sit: on the line under the title, flush right on the title line, or in a left column. */
  dates: "inline" | "right" | "left";
  /** Smaller type and tighter spacing, to fit a long history on one page. */
  compact: boolean;
  /** Education before experience (student and academic convention). */
  educationFirst: boolean;
};

const base = {
  colorable: false,
  serif: false,
  centered: false,
  upper: true,
  header: "plain",
  dates: "inline",
  compact: false,
  educationFirst: false,
} as const;

export const TEMPLATE_SPECS: Record<TemplateStyle, TemplateSpec> = {
  classic: { ...base, label: "Classic", accent: "#111111", rule: "accent" },
  modern: { ...base, label: "Modern", accent: "#1D4ED8", colorable: true, rule: "tint", upper: false },
  minimal: { ...base, label: "Minimal", accent: "#111111", rule: null },
  executive: { ...base, label: "Executive", accent: "#111111", rule: "grey", serif: true, centered: true },
  professional: { ...base, label: "Professional", accent: "#1F3A5F", colorable: true, rule: "accent", header: "rule", dates: "right" },
  bold: { ...base, label: "Bold", accent: "#1F3A5F", colorable: true, rule: "tint", header: "band", dates: "right", upper: false },
  compact: { ...base, label: "Compact", accent: "#111111", rule: "grey", dates: "right", compact: true },
  timeline: { ...base, label: "Timeline", accent: "#0F766E", colorable: true, rule: "tint", dates: "left", upper: false },
  harvard: { ...base, label: "Harvard", accent: "#111111", rule: "accent", serif: true, centered: true, dates: "right", educationFirst: true },
};

/** Marketing copy per template (templates pages, editor gallery). */
export const TEMPLATE_ABOUT: Record<TemplateStyle, { bestFor: string; note: string }> = {
  classic: {
    bestFor: "Any role, any industry",
    note: "Uppercase section headings with a solid rule. The safe default when you don't know who reads it first.",
  },
  modern: {
    bestFor: "Tech, product and marketing",
    note: "Colored section headings and a light rule. A touch of color that still prints well in black and white.",
  },
  professional: {
    bestFor: "Corporate, operations and management",
    note: "A strong rule under your name and dates aligned to the right edge, so a recruiter can scan your timeline in seconds.",
  },
  bold: {
    bestFor: "Sales, marketing and client-facing roles",
    note: "Your name on a solid color band. Stands out in a stack of resumes while the body stays plain, readable text.",
  },
  timeline: {
    bestFor: "Steady career progression",
    note: "Dates in a narrow left column, so each role lines up like a timeline. Good when your history tells the story.",
  },
  harvard: {
    bestFor: "Students, new grads and academic roles",
    note: "The university career-office format: serif type, centered name, education first, dates on the right.",
  },
  executive: {
    bestFor: "Senior, finance and legal roles",
    note: "Serif type with a centered header. Formal without decoration.",
  },
  minimal: {
    bestFor: "Simple, quiet design",
    note: "No rules, more white space. Lets a long work history breathe on one or two pages.",
  },
  compact: {
    bestFor: "Fitting 10+ years on one page",
    note: "Smaller type and tighter spacing with dates on the right. Built for a one-page resume when you have a lot to say.",
  },
};

/**
 * Accent colors offered on colorable templates. Dark enough for body-size text
 * on white (WCAG AA) and still distinct when printed in grayscale.
 */
export const ACCENT_COLORS = [
  { key: "navy", label: "Navy", hex: "#1F3A5F" },
  { key: "blue", label: "Blue", hex: "#1D4ED8" },
  { key: "teal", label: "Teal", hex: "#0F766E" },
  { key: "green", label: "Green", hex: "#166534" },
  { key: "violet", label: "Violet", hex: "#5440E8" },
  { key: "burgundy", label: "Burgundy", hex: "#8B1E3F" },
  { key: "charcoal", label: "Charcoal", hex: "#333333" },
] as const;

export type AccentKey = (typeof ACCENT_COLORS)[number]["key"];

export function parseTemplate(v: string | null | undefined): TemplateStyle {
  return TEMPLATE_STYLES.includes(v as TemplateStyle) ? (v as TemplateStyle) : "classic";
}

export function parseAccent(v: string | null | undefined): AccentKey | null {
  return ACCENT_COLORS.some((a) => a.key === v) ? (v as AccentKey) : null;
}

/** Mix a #RRGGBB colour with white; amount 0 = colour, 1 = white. */
export function tint(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => {
    const c = (n >> shift) & 255;
    return Math.round(c + (255 - c) * amount)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${ch(16)}${ch(8)}${ch(0)}`.toUpperCase();
}

export type ResolvedTemplate = Omit<TemplateSpec, "rule"> & {
  /** Rule colour under section headings, or null. */
  rule: string | null;
};

/** The template with the user's accent applied (ignored on templates without a color choice). */
export function resolveTemplate(template: TemplateStyle, accent?: string | null): ResolvedTemplate {
  const spec = TEMPLATE_SPECS[template];
  const picked = spec.colorable ? ACCENT_COLORS.find((a) => a.key === accent)?.hex : undefined;
  const color = picked ?? spec.accent;
  const rule =
    spec.rule === "accent" ? color : spec.rule === "tint" ? tint(color, 0.7) : spec.rule === "grey" ? "#8A8A86" : null;
  return { ...spec, accent: color, rule };
}

export type SectionKey = "summary" | "experience" | "education" | "certifications" | "achievements" | "skills";

export function sectionOrder(spec: Pick<TemplateSpec, "educationFirst">): SectionKey[] {
  return spec.educationFirst
    ? ["summary", "education", "experience", "certifications", "achievements", "skills"]
    : ["summary", "experience", "education", "certifications", "achievements", "skills"];
}

/** Section titles, matching the region conventions the PDF already used. */
export function sectionTitles(regionMode: string | undefined) {
  const eu = regionMode === "eu";
  return {
    summary: eu ? "Professional summary" : "Summary",
    experience: eu ? "Work experience" : "Experience",
    education: eu ? "Education and training" : "Education",
    certifications: "Certifications",
    achievements: "Achievements",
    skills: "Skills",
  };
}

/**
 * Paper size per region: US Letter for the US (the default — US recruiters and
 * printers expect 8.5×11 in), A4 for "eu". Sizes in PDF points.
 */
export function pageSizeFor(regionMode: string | undefined): { name: "LETTER" | "A4"; width: number; height: number } {
  return regionMode === "eu" ? { name: "A4", width: 595, height: 842 } : { name: "LETTER", width: 612, height: 792 };
}
