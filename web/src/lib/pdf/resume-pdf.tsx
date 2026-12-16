import path from "node:path";
import type { ReactNode } from "react";
import { Document, Font, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeContent } from "@/types/resume";
import { pageSizeFor, resolveTemplate, sectionOrder, sectionTitles, type SectionKey, type TemplateStyle } from "@/lib/resume-templates";

// The built-in PDF fonts only cover WinAnsi, so names in Cyrillic, Turkish or
// Uzbek Latin and characters like − or → came out blank or garbled. Liberation
// Sans/Serif are metric-compatible with Helvetica/Times and cover them (OFL,
// see fonts/LICENSE.txt). next.config traces this folder into the PDF route.
const FONT_DIR = path.join(process.cwd(), "src/lib/pdf/fonts");
Font.register({
  family: "ResumeSans",
  fonts: [
    { src: path.join(FONT_DIR, "LiberationSans-Regular.ttf"), fontWeight: 400 },
    { src: path.join(FONT_DIR, "LiberationSans-Bold.ttf"), fontWeight: 700 },
  ],
});
Font.register({
  family: "ResumeSerif",
  fonts: [
    { src: path.join(FONT_DIR, "LiberationSerif-Regular.ttf"), fontWeight: 400 },
    { src: path.join(FONT_DIR, "LiberationSerif-Bold.ttf"), fontWeight: 700 },
  ],
});
// Don't split words at arbitrary points across lines.
Font.registerHyphenationCallback((word) => [word]);

/** Region sets page density; compact templates tighten it; the template sets typography (see resume-templates). */
const density = {
  us: { padding: 36, fontSize: 10, name: 18, headline: 11, section: 11, gap: 10 },
  eu: { padding: 48, fontSize: 11, name: 20, headline: 12, section: 12, gap: 12 },
  compact: { padding: 26, fontSize: 9, name: 16, headline: 10, section: 10, gap: 7 },
};

export function ResumePdfDocument({
  content,
  title,
  regionMode = "us",
  template = "classic",
  accent,
}: {
  content: ResumeContent;
  title: string;
  regionMode?: string;
  template?: TemplateStyle;
  /** Accent key from ACCENT_COLORS; ignored on templates without a color choice. */
  accent?: string | null;
}) {
  const t = resolveTemplate(template, accent);
  const d = t.compact ? density.compact : regionMode === "eu" ? density.eu : density.us;
  const titles = sectionTitles(regionMode);
  const font = t.serif ? "ResumeSerif" : "ResumeSans";
  const band = t.header === "band";
  const muted = "#555";

  const s = StyleSheet.create({
    page: { padding: d.padding, fontSize: d.fontSize, fontFamily: font, lineHeight: t.compact ? 1.28 : 1.35, color: "#1c1c1c" },
    head: {
      textAlign: t.centered ? "center" : "left",
      ...(band
        ? {
            backgroundColor: t.accent,
            color: "#ffffff",
            marginTop: -d.padding,
            marginHorizontal: -d.padding,
            paddingTop: d.padding * 0.75,
            paddingBottom: d.padding * 0.6,
            paddingHorizontal: d.padding,
          }
        : {}),
      ...(t.header === "rule" ? { borderBottomWidth: 2.5, borderBottomColor: t.accent, paddingBottom: 7 } : {}),
    },
    name: { fontSize: d.name, fontWeight: 700, color: band ? "#ffffff" : t.accent, lineHeight: 1.2, marginBottom: 4 },
    headline: { fontSize: d.headline, color: band ? "#ffffff" : "#333", marginBottom: 5 },
    section: {
      fontSize: d.section,
      fontWeight: 700,
      color: t.accent,
      marginTop: d.gap,
      marginBottom: 4,
      paddingBottom: 1.5,
      ...(t.rule ? { borderBottomWidth: 1, borderBottomColor: t.rule } : {}),
      ...(t.upper ? { textTransform: "uppercase" as const, letterSpacing: 0.6 } : {}),
    },
    row: { marginBottom: 2 },
    strong: { fontWeight: 700 },
    meta: { color: muted, marginBottom: 2 },
    bullet: { marginLeft: 8, marginBottom: 1.5 },
    block: { marginBottom: t.compact ? 4 : 6 },
    titleRow: { flexDirection: "row", justifyContent: "space-between" },
    titleText: { fontWeight: 700, flexShrink: 1, paddingRight: 8 },
    dateRight: { color: muted, flexShrink: 0 },
    leftRow: { flexDirection: "row" },
    leftCol: { width: "22%", paddingRight: 10, color: muted },
    rightCol: { flex: 1 },
  });

  const c = content;
  const contactLine = [c.contact.email, c.contact.phone, c.contact.location].filter(Boolean).join(" · ");
  const links = (c.contact.links ?? []).filter(Boolean).join(" · ");
  const certs = (c.certifications ?? []).filter((x) => x.name);
  const achievements = (c.achievements ?? []).filter((x) => x.title);

  const bulletList = (items: string[]) =>
    items.map((b, i) => (
      <Text key={i} style={s.bullet}>
        • {b}
      </Text>
    ));

  /** One job or school, laid out like the on-screen preview. Reading order stays title → dates → details. */
  const entry = (key: string, title: string, dates: string, place: string | undefined, sub: string | undefined, body: ReactNode, keepTogether: boolean) => {
    if (t.dates === "left") {
      return (
        <View key={key} wrap={!keepTogether} style={[s.block, s.leftRow]}>
          <View style={s.leftCol}>
            <Text>{dates}</Text>
            {place ? <Text>{place}</Text> : null}
          </View>
          <View style={s.rightCol}>
            <Text style={s.strong}>{title}</Text>
            {sub ? <Text style={s.meta}>{sub}</Text> : null}
            {body}
          </View>
        </View>
      );
    }
    if (t.dates === "right") {
      const meta = [sub, place].filter(Boolean).join(" · ");
      return (
        <View key={key} wrap={!keepTogether} style={s.block}>
          <View style={s.titleRow}>
            <Text style={s.titleText}>{title}</Text>
            {dates ? <Text style={s.dateRight}>{dates}</Text> : null}
          </View>
          {meta ? <Text style={s.meta}>{meta}</Text> : null}
          {body}
        </View>
      );
    }
    const meta = [sub, dates, place].filter(Boolean).join(" · ");
    return (
      <View key={key} wrap={!keepTogether} style={s.block}>
        <Text style={s.strong}>{title}</Text>
        {meta ? <Text style={[s.meta, { marginBottom: 3 }]}>{meta}</Text> : null}
        {body}
      </View>
    );
  };

  const sections: Record<SectionKey, ReactNode> = {
    summary: c.summary ? (
      <>
        <Text style={s.section}>{titles.summary}</Text>
        <Text style={s.row}>{c.summary}</Text>
      </>
    ) : null,
    experience:
      c.experience.length > 0 ? (
        <>
          <Text style={s.section}>{titles.experience}</Text>
          {c.experience.map((ex) =>
            entry(
              ex.id,
              t.dates === "inline" ? [ex.role, ex.company].filter(Boolean).join(" — ") : ex.role || ex.company,
              [ex.start, ex.end].filter(Boolean).join(" – "),
              ex.location,
              t.dates === "inline" ? undefined : ex.role ? ex.company : undefined,
              bulletList(ex.bullets.map((b) => b.text.trim()).filter(Boolean)),
              true,
            ),
          )}
        </>
      ) : null,
    education:
      c.education.length > 0 ? (
        <>
          <Text style={s.section}>{titles.education}</Text>
          {c.education.map((ed) =>
            entry(
              ed.id,
              ed.school,
              [ed.start, ed.end].filter(Boolean).join(" – "),
              undefined,
              [ed.degree, ed.gpa ? `GPA ${ed.gpa}` : undefined].filter(Boolean).join(" · ") || undefined,
              bulletList((ed.achievements ?? []).map((a) => a.trim()).filter(Boolean)),
              false,
            ),
          )}
        </>
      ) : null,
    certifications:
      certs.length > 0 ? (
        <>
          <Text style={s.section}>{titles.certifications}</Text>
          {certs.map((x) => (
            <Text key={x.id} style={s.row}>
              <Text style={s.strong}>{x.name}</Text>
              {[x.issuer, x.date].filter(Boolean).length ? ` · ${[x.issuer, x.date].filter(Boolean).join(", ")}` : ""}
            </Text>
          ))}
        </>
      ) : null,
    achievements:
      achievements.length > 0 ? (
        <>
          <Text style={s.section}>{titles.achievements}</Text>
          {achievements.map((x) => (
            <Text key={x.id} style={s.row}>
              <Text style={s.strong}>{x.title}</Text>
              {x.date ? ` (${x.date})` : ""}
              {x.description ? ` — ${x.description}` : ""}
            </Text>
          ))}
        </>
      ) : null,
    skills:
      c.skills.length > 0 ? (
        <>
          <Text style={s.section}>{titles.skills}</Text>
          <Text>{c.skills.join(", ")}</Text>
        </>
      ) : null,
  };

  return (
    <Document title={title}>
      <Page size={pageSizeFor(regionMode).name} style={s.page}>
        <View style={s.head}>
          <Text style={s.name}>{c.contact.fullName || "Name"}</Text>
          {c.headline ? <Text style={s.headline}>{c.headline}</Text> : null}
          {contactLine ? <Text style={s.row}>{contactLine}</Text> : null}
          {links ? <Text style={s.row}>{links}</Text> : null}
        </View>
        {sectionOrder(t).map((k) => (
          <View key={k}>{sections[k]}</View>
        ))}
      </Page>
    </Document>
  );
}
