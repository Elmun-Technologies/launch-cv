import type { ReactNode } from "react";
import { GuidePage, guideLd, guideWordCount } from "@/components/site/seo/guide-page";
import { GuideTable } from "@/components/site/seo/guide-table";
import { LetterSheet, letterPlainText } from "@/components/site/seo/letter-sheet";
import { WordDownload } from "@/components/site/tools/word-download";
import { buildMarketingMetadata, DEFAULT_OG_IMAGE, fitTitle } from "@/lib/build-metadata";
import { SITE_AUTHOR } from "@/lib/author";
import {
  THANKYOU_DONTS,
  THANKYOU_DOS,
  THANKYOU_FAQS,
  THANKYOU_PUBLISHED,
  THANKYOU_QUICK,
  THANKYOU_READING,
  THANKYOU_SECTIONS,
  THANKYOU_SUBJECTS,
  THANKYOU_TEMPLATES,
  THANKYOU_TIMING,
  THANKYOU_UPDATED,
} from "@/lib/seo/thank-you-email";

const PATH = "/thank-you-email-after-interview";
const CRUMB = "Thank-you email";
const TITLE = fitTitle(
  "Thank-You Email After Interview: 7 Templates & Timing (2026)",
  "Thank-You Email After Interview: 7 Templates (2026)",
  "Thank-You Email After Interview (2026)",
);
const HEADLINE = "Thank-you email after an interview: when to send it, what to say, and 7 templates";
const DESCRIPTION =
  "Thank-you email templates for after an interview: standard, panel, final round, phone screen, video and a formal letter. When to send it, subject lines, what to avoid.";

export const metadata = buildMarketingMetadata({
  title: TITLE,
  description: DESCRIPTION,
  pathname: PATH,
  image: DEFAULT_OG_IMAGE,
  type: "article",
  article: { publishedTime: THANKYOU_PUBLISHED, modifiedTime: THANKYOU_UPDATED, authors: [SITE_AUTHOR.name], section: "Career" },
  keywords: [
    "thank you email after interview",
    "thank you letter after interview",
    "interview thank you email",
    "post interview thank you email",
    "thank you email after phone interview",
    "thank you email after second interview",
  ],
});

const RELATED: { href: string; t: string; d: string }[] = [
  { href: "/follow-up-email-after-applying", t: "Follow-up email templates", d: "Still no news a week after the interview? Send this next." },
  { href: "/features/interview-prep", t: "Interview prep", d: "Practice the questions before the next round." },
  { href: "/resignation-letter", t: "Resignation letter templates", d: "Got the offer? Give notice the right way." },
  { href: "/free-ats-check", t: "Free ATS check", d: "Keep applying while you wait — check your resume first." },
];

function DosDonts() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-3.5">
      <div className="rounded-[24px] bg-white p-5 sm:p-6">
        <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#0b7a4f]">Do</p>
        <ul className="mt-3 space-y-2.5">
          {THANKYOU_DOS.map((d) => (
            <li key={d} className="flex gap-2.5 text-[14px] leading-[21px] text-[#24223a]">
              <span aria-hidden="true" className="mt-[3px] inline-flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-[#dcf5ea] text-[#0b7a4f]">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[24px] bg-white p-5 sm:p-6">
        <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#c2410c]">Don&apos;t</p>
        <ul className="mt-3 space-y-2.5">
          {THANKYOU_DONTS.map((d) => (
            <li key={d} className="flex gap-2.5 text-[14px] leading-[21px] text-[#24223a]">
              <span aria-hidden="true" className="mt-[3px] inline-flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-[#fde2d5] text-[#c2410c]">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ThankYouEmailPage() {
  const words = guideWordCount(THANKYOU_SECTIONS, THANKYOU_FAQS, [
    ...THANKYOU_QUICK,
    ...THANKYOU_DOS,
    ...THANKYOU_DONTS,
    ...THANKYOU_SUBJECTS,
    ...THANKYOU_TIMING.flat(),
    ...THANKYOU_TEMPLATES.flatMap((t) => t.letter.paragraphs),
  ]);
  const ld = guideLd({
    path: PATH,
    headline: HEADLINE,
    description: DESCRIPTION,
    crumb: CRUMB,
    published: THANKYOU_PUBLISHED,
    updated: THANKYOU_UPDATED,
    words,
    section: "Career",
    faqs: THANKYOU_FAQS,
  });

  const figures: Record<string, ReactNode> = {
    timing: <GuideTable label="When to send a thank-you email" caption="When to send a thank-you email after each kind of interview" columns={["Situation", "Send it", "Note"]} rows={THANKYOU_TIMING} />,
    etiquette: <DosDonts />,
  };
  THANKYOU_TEMPLATES.forEach((t) => {
    figures[t.id] = (
      <LetterSheet
        heading={t.title}
        headingId={`${t.id}-letter`}
        letter={t.letter}
        copyLabel="Copy text"
        placeholders
        numbered={false}
        actions={<WordDownload text={letterPlainText(t.letter)} filename={`thank-you-${t.id}`} srLabel={`Download ${t.title.toLowerCase()} as Word`} />}
        footnote="Replace every [bracketed] placeholder, and cut anything that doesn't apply."
      />
    );
  });

  return (
    <GuidePage
      ld={ld}
      path={PATH}
      crumb={CRUMB}
      title="Thank-you email after an interview:"
      muted="timing, what to say, and 7 templates."
      lead="Send it within 24 hours, keep it short, and make it specific. Here's when to send it, what to say, and seven templates to copy — from a one-on-one to a panel, a phone screen and a formal letter."
      updated={THANKYOU_UPDATED}
      words={words}
      sections={THANKYOU_SECTIONS}
      figures={figures}
      keyFacts={{ afterSection: "should-you", title: "Quick rules", lead: "Within a day, under 150 words, one per interviewer.", facts: THANKYOU_QUICK }}
      faqs={THANKYOU_FAQS}
      aside={{
        label: "Next round",
        title: "Get ready for the next interview",
        sub: "Practice role-specific questions and get feedback on your answers before the next round.",
        cta: { cta: "interview_prep", location: "thank_you_email", href: "/features/interview-prep", label: "Practice interview questions" },
        card: { title: "Heard nothing for a week?", sub: "Three check-in templates for after the silence.", href: "/follow-up-email-after-applying", link: "Follow-up email templates" },
      }}
      related={RELATED}
      reading={THANKYOU_READING}
      finalCta={{
        title: "Keep applying while you wait.",
        sub: "The free ATS check flags missing keywords, columns, tables and contact details before your next application.",
        cta: "free_ats_check",
        location: "thank_you_email_footer",
        href: "/free-ats-check",
        label: "Check my resume — free",
      }}
    />
  );
}
