import { AlignmentType, BorderStyle, Document, LevelFormat, Packer, Paragraph, ShadingType, TabStopType, TextRun } from "docx";
import type { ResumeContent } from "@/types/resume";
import { pageSizeFor, parseTemplate, resolveTemplate, sectionOrder, sectionTitles, type SectionKey } from "@/lib/resume-templates";

/**
 * Word export of a resume. One column, real headings, real bullet lists and
 * no tables or text boxes, so applicant tracking systems that ask for .docx
 * read it the same way they read the PDF. Same sections and order as the PDF,
 * with the chosen template's font, accent, header and date placement (the
 * Timeline template's left date column becomes right-aligned dates, since Word
 * would need a table for it).
 */

const FONT = "Calibri";
const SERIF = "Cambria";
const TWIP_PER_PT = 20;
const MARGIN = 0.7 * 72 * TWIP_PER_PT; // 0.7 in

const text = (t: string, opts: { bold?: boolean; size?: number; color?: string; font?: string } = {}) =>
  new TextRun({ text: t, font: opts.font ?? FONT, bold: opts.bold, size: opts.size ?? 21, color: opts.color });

const line = (children: TextRun[], after = 40) => new Paragraph({ spacing: { after }, children });
const bullet = (t: string, run: (t: string) => TextRun) =>
  new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 30 }, children: [run(t)] });
const join = (parts: (string | undefined)[], sep: string) => parts.filter((p) => p && p.trim()).join(sep);
const hex = (c: string) => c.replace("#", "").toUpperCase();

export async function resumeDocxBuffer(
  c: ResumeContent,
  opts: { title: string; regionMode?: string; template?: string | null; accent?: string | null },
): Promise<Buffer> {
  const t = resolveTemplate(parseTemplate(opts.template), opts.accent);
  const titles = sectionTitles(opts.regionMode);
  const page = pageSizeFor(opts.regionMode);
  const font = t.serif ? SERIF : FONT;
  const size = t.compact ? 19 : 21;
  const accent = hex(t.accent);
  const band = t.header === "band";
  const contentWidth = page.width * TWIP_PER_PT - 2 * MARGIN;
  const run = (s: string, o: { bold?: boolean; size?: number; color?: string } = {}) => text(s, { size, font, ...o });
  const body: Paragraph[] = [];

  const heading = (title: string) =>
    new Paragraph({
      spacing: { before: t.compact ? 140 : 200, after: 80 },
      ...(t.rule ? { border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: hex(t.rule), space: 2 } } } : {}),
      children: [
        new TextRun({
          text: t.upper ? title.toUpperCase() : title,
          font,
          bold: true,
          size: size + 2,
          color: accent,
          characterSpacing: t.upper ? 10 : undefined,
        }),
      ],
    });

  /** Title line with dates: on the next line (inline) or flush right via a right tab stop. */
  const entryHead = (title: string, dates: string, sub: string | undefined, place: string | undefined) => {
    if (t.dates === "inline") {
      body.push(line([run(title, { bold: true })], 0));
      const meta = join([sub, dates, place], " · ");
      if (meta) body.push(line([run(meta, { color: "555555" })], 40));
      return;
    }
    body.push(
      new Paragraph({
        spacing: { after: 0 },
        tabStops: [{ type: TabStopType.RIGHT, position: contentWidth }],
        children: [run(title, { bold: true }), ...(dates ? [run(`\t${dates}`, { color: "555555" })] : [])],
      }),
    );
    const meta = join([sub, place], " · ");
    if (meta) body.push(line([run(meta, { color: "555555" })], 40));
  };

  // Header
  const align = t.centered ? AlignmentType.CENTER : AlignmentType.LEFT;
  const headPara = (children: TextRun[], after: number, last = false) =>
    new Paragraph({
      alignment: align,
      spacing: { after },
      children,
      ...(band ? { shading: { type: ShadingType.CLEAR, fill: accent, color: "auto" } } : {}),
      ...(last && t.header === "rule" ? { border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: accent, space: 6 } } } : {}),
    });
  const onHead = band ? "FFFFFF" : undefined;
  const headLines: { runs: TextRun[]; after: number }[] = [
    { runs: [run(c.contact.fullName || "Name", { bold: true, size: t.compact ? 32 : 36, color: band ? "FFFFFF" : accent })], after: 40 },
  ];
  if (c.headline) headLines.push({ runs: [run(c.headline, { size: size + 2, color: onHead })], after: 40 });
  const contact = join([c.contact.email, c.contact.phone, c.contact.location], " · ");
  if (contact) headLines.push({ runs: [run(contact, { color: onHead })], after: 40 });
  const links = join(c.contact.links ?? [], " · ");
  if (links) headLines.push({ runs: [run(links, { color: onHead })], after: 40 });
  headLines.forEach((h, i) => body.push(headPara(h.runs, h.after, i === headLines.length - 1)));

  const certs = (c.certifications ?? []).filter((x) => x.name);
  const achievements = (c.achievements ?? []).filter((x) => x.title);

  const write: Record<SectionKey, () => void> = {
    summary: () => {
      if (!c.summary) return;
      body.push(heading(titles.summary));
      body.push(line([run(c.summary)], 60));
    },
    experience: () => {
      if (c.experience.length === 0) return;
      body.push(heading(titles.experience));
      for (const ex of c.experience) {
        const inline = t.dates === "inline";
        entryHead(
          inline ? join([ex.role, ex.company], " — ") : ex.role || ex.company,
          join([ex.start, ex.end], " – "),
          inline ? undefined : ex.role ? ex.company : undefined,
          ex.location,
        );
        for (const b of ex.bullets) if (b.text.trim()) body.push(bullet(b.text.trim(), (s) => run(s)));
        body.push(new Paragraph({ spacing: { after: t.compact ? 30 : 60 }, children: [] }));
      }
    },
    education: () => {
      if (c.education.length === 0) return;
      body.push(heading(titles.education));
      for (const ed of c.education) {
        entryHead(ed.school, join([ed.start, ed.end], " – "), join([ed.degree, ed.gpa ? `GPA ${ed.gpa}` : undefined], " · ") || undefined, undefined);
        for (const a of ed.achievements ?? []) if (a.trim()) body.push(bullet(a.trim(), (s) => run(s)));
      }
    },
    certifications: () => {
      if (certs.length === 0) return;
      body.push(heading(titles.certifications));
      for (const x of certs) {
        const rest = join([x.issuer, x.date], ", ");
        body.push(line([run(x.name, { bold: true }), ...(rest ? [run(` · ${rest}`)] : [])]));
      }
    },
    achievements: () => {
      if (achievements.length === 0) return;
      body.push(heading(titles.achievements));
      for (const x of achievements) {
        body.push(
          line([run(x.title, { bold: true }), ...(x.date ? [run(` (${x.date})`)] : []), ...(x.description ? [run(` — ${x.description}`)] : [])]),
        );
      }
    },
    skills: () => {
      if (c.skills.length === 0) return;
      body.push(heading(titles.skills));
      body.push(line([run(c.skills.join(", "))]));
    },
  };
  for (const k of sectionOrder(t)) write[k]();

  const doc = new Document({
    title: opts.title,
    creator: c.contact.fullName || undefined,
    styles: { default: { document: { run: { font, size } } } },
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 220 } } } }],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: page.width * TWIP_PER_PT, height: page.height * TWIP_PER_PT },
            margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
          },
        },
        children: body,
      },
    ],
  });
  return Packer.toBuffer(doc);
}


/**
 * Word file for a cover letter: the resume's contact header (so the pair looks
 * like a set), today's date, then the letter as written, one paragraph per block.
 */
export async function coverLetterDocxBuffer(
  c: ResumeContent,
  letter: string,
  opts: { regionMode?: string; date?: Date },
): Promise<Buffer> {
  const page = pageSizeFor(opts.regionMode);
  const body: Paragraph[] = [];
  body.push(new Paragraph({ spacing: { after: 40 }, children: [text(c.contact.fullName || "Name", { bold: true, size: 32 })] }));
  const contact = join([c.contact.email, c.contact.phone, c.contact.location], " · ");
  if (contact) body.push(line([text(contact)]));
  const links = join(c.contact.links ?? [], " · ");
  if (links) body.push(line([text(links)]));
  const date = (opts.date ?? new Date()).toLocaleDateString(opts.regionMode === "eu" ? "en-GB" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  body.push(new Paragraph({ spacing: { before: 280, after: 240 }, children: [text(date)] }));
  body.push(...letterBlocks(letter));
  const doc = new Document({
    creator: c.contact.fullName || undefined,
    title: "Cover letter",
    styles: { default: { document: { run: { font: FONT, size: 22 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: page.width * TWIP_PER_PT, height: page.height * TWIP_PER_PT },
            margin: { top: MARGIN * 1.3, bottom: MARGIN, left: MARGIN * 1.3, right: MARGIN * 1.3 },
          },
        },
        children: body,
      },
    ],
  });
  return Packer.toBuffer(doc);
}

/** Text blocks split on blank lines, one Word paragraph each, line breaks kept. */
function letterBlocks(letter: string, opts: { boldFirstLine?: boolean } = {}): Paragraph[] {
  const out: Paragraph[] = [];
  for (const block of letter.replace(/\r\n?/g, "\n").split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim());
    if (!lines.length) continue;
    const runs: TextRun[] = [];
    lines.forEach((l, i) => {
      const head = opts.boldFirstLine && out.length === 0 && i === 0;
      runs.push(new TextRun({ text: l, font: FONT, size: head ? 30 : 22, bold: head || undefined, break: i > 0 ? 1 : undefined }));
    });
    out.push(new Paragraph({ spacing: { after: 200, line: 300 }, children: runs }));
  }
  return out;
}

/**
 * Word file for a plain-text letter with no account behind it (the free
 * resignation letter templates and generator). The text is laid out as
 * written; when it opens with a sender block (not "Subject:" or a greeting),
 * the first line — the sender's name — is set bold.
 */
export async function plainLetterDocxBuffer(letter: string, opts: { title: string }): Promise<Buffer> {
  const boldFirstLine = !/^(subject:|dear\b|hi\b|hello\b)/i.test(letter.trimStart());
  const page = pageSizeFor("us");
  const doc = new Document({
    title: opts.title,
    styles: { default: { document: { run: { font: FONT, size: 22 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: page.width * TWIP_PER_PT, height: page.height * TWIP_PER_PT },
            margin: { top: MARGIN * 1.3, bottom: MARGIN, left: MARGIN * 1.3, right: MARGIN * 1.3 },
          },
        },
        children: letterBlocks(letter, { boldFirstLine }),
      },
    ],
  });
  return Packer.toBuffer(doc);
}
