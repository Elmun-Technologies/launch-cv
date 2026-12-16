import type { ReactNode } from "react";
import type { ResumeContent } from "@/types/resume";
import { pageSizeFor, resolveTemplate, sectionOrder, sectionTitles, type SectionKey, type TemplateStyle } from "@/lib/resume-templates";

export type { TemplateStyle } from "@/lib/resume-templates";

/**
 * On-screen twin of the exported PDF (lib/pdf/resume-pdf.tsx): same sections,
 * same order, same layout rules, only the user's own content. Sizes are in em
 * against a base that scales with the container, so the page keeps the paper
 * proportions (US Letter, or A4 for EU) at any width.
 */
export function ResumePreview({
  content,
  regionMode,
  template = "classic",
  accent,
  fit = "page",
}: {
  content: ResumeContent;
  regionMode?: string;
  title?: string;
  template?: TemplateStyle;
  /** Accent key from ACCENT_COLORS; ignored on templates without a color choice. */
  accent?: string | null;
  /** "content" crops the sheet to the text instead of a full paper page (marketing previews). */
  fit?: "page" | "content";
}) {
  const t = resolveTemplate(template, accent);
  const paper = pageSizeFor(regionMode);
  const titles = sectionTitles(regionMode);
  const c = content;
  const contactLine = [c.contact.email, c.contact.phone, c.contact.location].filter(Boolean).join(" · ");
  const links = (c.contact.links ?? []).filter(Boolean).join(" · ");
  const certs = (c.certifications ?? []).filter((x) => x.name);
  const achievements = (c.achievements ?? []).filter((x) => x.title);
  const empty = !c.contact.fullName && !c.summary && c.experience.length === 0 && c.education.length === 0 && c.skills.length === 0;

  // Page density: compact templates use smaller type and margins (mirrors the PDF).
  const pad = t.compact ? 2.9 : 3.6;
  const baseSize = t.compact ? 9 : 10;
  const band = t.header === "band";
  const muted = "#555";

  const heading = (text: string) => (
    <p
      className="mb-[0.4em] mt-[1.1em] pb-[0.15em] font-bold"
      style={{
        color: t.accent,
        fontSize: "1.1em",
        letterSpacing: t.upper ? "0.06em" : undefined,
        textTransform: t.upper ? "uppercase" : undefined,
        borderBottom: t.rule ? `1px solid ${t.rule}` : undefined,
      }}
    >
      {text}
    </p>
  );

  /** One job or school: title, dates and location placed per template, then details. */
  const entry = (key: string, title: string, dates: string, place: string | undefined, sub: string | undefined, body: ReactNode) => {
    if (t.dates === "left") {
      return (
        <div key={key} className="mb-[0.6em] flex gap-[1em]">
          <div className="w-[22%] shrink-0" style={{ color: muted }}>
            <p>{dates}</p>
            {place ? <p>{place}</p> : null}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold">{title}</p>
            {sub ? <p style={{ color: muted }}>{sub}</p> : null}
            {body}
          </div>
        </div>
      );
    }
    if (t.dates === "right") {
      const meta = [sub, place].filter(Boolean).join(" · ");
      return (
        <div key={key} className="mb-[0.6em]">
          <div className="flex items-baseline justify-between gap-[1em]">
            <p className="min-w-0 font-bold">{title}</p>
            {dates ? (
              <p className="shrink-0 whitespace-nowrap" style={{ color: muted }}>
                {dates}
              </p>
            ) : null}
          </div>
          {meta ? <p style={{ color: muted }}>{meta}</p> : null}
          {body}
        </div>
      );
    }
    const meta = [sub, dates, place].filter(Boolean).join(" · ");
    return (
      <div key={key} className="mb-[0.6em]">
        <p className="font-bold">{title}</p>
        {meta ? (
          <p className="mb-[0.3em]" style={{ color: muted }}>
            {meta}
          </p>
        ) : null}
        {body}
      </div>
    );
  };

  const bullets = (items: string[]) =>
    items.length ? (
      <div className={t.dates === "inline" ? "" : "mt-[0.25em]"}>
        {items.map((b, i) => (
          <p key={i} className="mb-[0.15em] pl-[0.8em] -indent-[0.8em]">
            •&nbsp;{b}
          </p>
        ))}
      </div>
    ) : null;

  const sections: Record<SectionKey, ReactNode> = {
    summary: c.summary ? (
      <>
        {heading(titles.summary)}
        <p>{c.summary}</p>
      </>
    ) : null,
    experience:
      c.experience.length > 0 ? (
        <>
          {heading(titles.experience)}
          {c.experience.map((ex) =>
            entry(
              ex.id,
              t.dates === "inline" ? [ex.role, ex.company].filter(Boolean).join(" — ") : ex.role || ex.company,
              [ex.start, ex.end].filter(Boolean).join(" – "),
              ex.location,
              t.dates === "inline" ? undefined : ex.role ? ex.company : undefined,
              bullets(ex.bullets.map((b) => b.text.trim()).filter(Boolean)),
            ),
          )}
        </>
      ) : null,
    education:
      c.education.length > 0 ? (
        <>
          {heading(titles.education)}
          {c.education.map((ed) =>
            entry(
              ed.id,
              ed.school,
              [ed.start, ed.end].filter(Boolean).join(" – "),
              undefined,
              [ed.degree, ed.gpa ? `GPA ${ed.gpa}` : undefined].filter(Boolean).join(" · ") || undefined,
              bullets((ed.achievements ?? []).map((a) => a.trim()).filter(Boolean)),
            ),
          )}
        </>
      ) : null,
    certifications:
      certs.length > 0 ? (
        <>
          {heading(titles.certifications)}
          {certs.map((x) => (
            <p key={x.id} className="mb-[0.2em]">
              <span className="font-bold">{x.name}</span>
              {[x.issuer, x.date].filter(Boolean).length ? ` · ${[x.issuer, x.date].filter(Boolean).join(", ")}` : ""}
            </p>
          ))}
        </>
      ) : null,
    achievements:
      achievements.length > 0 ? (
        <>
          {heading(titles.achievements)}
          {achievements.map((x) => (
            <p key={x.id} className="mb-[0.2em]">
              <span className="font-bold">{x.title}</span>
              {x.date ? ` (${x.date})` : ""}
              {x.description ? ` — ${x.description}` : ""}
            </p>
          ))}
        </>
      ) : null,
    skills:
      c.skills.length > 0 ? (
        <>
          {heading(titles.skills)}
          <p>{c.skills.join(", ")}</p>
        </>
      ) : null,
  };

  const header = (
    <div
      style={{
        textAlign: t.centered ? "center" : undefined,
        ...(band
          ? { background: t.accent, color: "#ffffff", margin: `-${pad}em -${pad}em 0`, padding: `${pad * 0.75}em ${pad}em ${pad * 0.6}em` }
          : {}),
        ...(t.header === "rule" ? { borderBottom: `0.25em solid ${t.accent}`, paddingBottom: "0.7em" } : {}),
      }}
    >
      <p className="font-bold" style={{ fontSize: "1.8em", color: band ? "#ffffff" : t.accent, lineHeight: 1.15 }}>
        {c.contact.fullName || "Your name"}
      </p>
      {c.headline ? (
        <p className="mt-[0.3em]" style={{ fontSize: "1.1em", color: band ? "#ffffff" : "#333" }}>
          {c.headline}
        </p>
      ) : null}
      {contactLine ? <p className="mt-[0.5em]">{contactLine}</p> : null}
      {links ? <p className="mt-[0.15em]">{links}</p> : null}
    </div>
  );

  return (
    <div className="w-full [container-type:inline-size]">
      <div
        className="w-full overflow-hidden rounded-[3px] bg-white text-[#1c1c1c] shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
        style={{
          aspectRatio: fit === "page" ? `${paper.width} / ${paper.height}` : undefined,
          fontSize: `calc(100cqw * ${baseSize} / ${paper.width})`,
          lineHeight: t.compact ? 1.28 : 1.35,
          padding: `${pad}em`,
          fontFamily: t.serif ? "Georgia, 'Times New Roman', serif" : "Helvetica, Arial, sans-serif",
        }}
      >
        {empty ? (
          <div className="flex h-full items-center justify-center text-center text-[1.3em] text-[#6E6E6A]">
            Your resume appears here as you fill it in.
          </div>
        ) : (
          <>
            {header}
            {sectionOrder(t).map((k) => (
              <div key={k}>{sections[k]}</div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
