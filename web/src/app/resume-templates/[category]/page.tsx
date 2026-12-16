import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, guideLd, guideWordCount } from "@/components/site/seo/guide-page";
import { CtaLink } from "@/components/cta-link";
import { ResumePreview } from "@/components/resume-preview";
import { PaperPeek } from "@/components/site/paper-peek";
import { btnDark } from "@/components/site/ui";
import { buildMarketingMetadata, DEFAULT_OG_IMAGE, fitTitle } from "@/lib/build-metadata";
import { SITE_AUTHOR } from "@/lib/author";
import { getResumeExample } from "@/lib/resume-examples";
import { exampleToContent } from "@/lib/example-to-content";
import { isFreeTemplate } from "@/lib/download-gate";
import { TEMPLATE_ABOUT, TEMPLATE_SPECS, type TemplateStyle } from "@/lib/resume-templates";
import {
  STUDENT_SAMPLE,
  TEMPLATE_CATEGORIES,
  TEMPLATE_CATEGORIES_PUBLISHED,
  TEMPLATE_CATEGORIES_UPDATED,
  getTemplateCategory,
  type TemplateCategory,
} from "@/lib/seo/template-categories";
import type { ResumeContent } from "@/types/resume";

type Params = { category: string };

// Unknown slugs 404 via notFound() (see resume-examples/[slug] for why not dynamicParams = false).
export function generateStaticParams(): Params[] {
  return TEMPLATE_CATEGORIES.map((c) => ({ category: c.slug }));
}

const pathFor = (c: TemplateCategory) => `/resume-templates/${c.slug}`;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const c = getTemplateCategory(category);
  if (!c) return {};
  return buildMarketingMetadata({
    title: fitTitle(c.metaTitle, c.crumb),
    description: c.description,
    pathname: pathFor(c),
    image: DEFAULT_OG_IMAGE,
    type: "article",
    article: {
      publishedTime: TEMPLATE_CATEGORIES_PUBLISHED,
      modifiedTime: TEMPLATE_CATEGORIES_UPDATED,
      authors: [SITE_AUTHOR.name],
      section: "Resume Templates",
    },
    keywords: c.keywords,
  });
}

function sampleContent(c: TemplateCategory): ResumeContent | null {
  if (c.sample === "student") return STUDENT_SAMPLE;
  const e = getResumeExample(c.sample);
  return e ? exampleToContent(e) : null;
}

const startHref = (t: TemplateStyle) => `/register?next=${encodeURIComponent(`/resume/new?template=${t}`)}`;

/** The templates that fit this intent, each on a lilac stage with its own "Use" button. */
function TemplateGrid({ c, content }: { c: TemplateCategory; content: ResumeContent }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
      {c.templates.map((t) => (
        <li key={t} className="flex flex-col rounded-[24px] bg-white p-2 sm:p-2.5">
          <div className="relative h-[260px] overflow-hidden rounded-[18px] bg-[#e4dfff] sm:h-[320px]">
            <PaperPeek className="absolute bottom-0 left-1/2 top-5 w-[250px] -translate-x-1/2 rounded-t-[6px] shadow-[0_24px_48px_-20px_rgba(10,6,60,.45)] [--peek:0.5] sm:w-[290px] sm:[--peek:0.55]">
              <ResumePreview content={content} template={t} />
            </PaperPeek>
            {isFreeTemplate(t) ? (
              <span className="absolute left-3 top-3 rounded-full bg-[#111118] px-2.5 py-1 text-[11px] font-bold text-white">Free PDF</span>
            ) : null}
          </div>
          <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-[19px] font-extrabold tracking-[-0.02em] text-[#121226]">{TEMPLATE_SPECS[t].label}</h3>
              <p className="text-[13px] text-[#66647c]">{TEMPLATE_ABOUT[t].bestFor}</p>
            </div>
            <p className="mt-1 flex-1 text-[14px] leading-[22px] text-[#4a4862]">{c.fit[t] ?? TEMPLATE_ABOUT[t].note}</p>
            <CtaLink
              cta="use_template"
              location={`template_category:${c.slug}:${t}`}
              href={startHref(t)}
              className={`${btnDark} mt-3 self-start !px-5 !py-3 !text-[14px]`}
            >
              Use {TEMPLATE_SPECS[t].label}
            </CtaLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function TemplateCategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const c = getTemplateCategory(category);
  if (!c) notFound();
  const content = sampleContent(c);
  const path = pathFor(c);
  const words = guideWordCount(c.sections, c.faqs, c.quick);
  const headline = `${c.title.replace(/\.$/, "")}: ${c.muted.replace(/\.$/, "").toLowerCase()}`;
  const parent = { href: "/resume-templates", label: "Resume templates" };
  const others = TEMPLATE_CATEGORIES.filter((x) => x.slug !== c.slug);
  const first = c.templates[0];

  const ld = guideLd({
    path,
    headline,
    description: c.description,
    crumb: c.crumb,
    published: TEMPLATE_CATEGORIES_PUBLISHED,
    updated: TEMPLATE_CATEGORIES_UPDATED,
    words,
    section: "Resume Templates",
    faqs: c.faqs,
    parent,
  });

  return (
    <GuidePage
      ld={ld}
      path={path}
      crumb={c.crumb}
      parent={parent}
      title={c.title}
      muted={c.muted}
      lead={c.lead}
      updated={TEMPLATE_CATEGORIES_UPDATED}
      words={words}
      intro={{
        heading: "More template styles",
        node: (
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link href="/resume-templates" className="inline-flex rounded-full bg-white px-3.5 py-2 text-[14px] font-semibold text-[#121226] hover:bg-[#e4dfff]">
                All templates
              </Link>
            </li>
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={pathFor(o)}
                  className="inline-flex rounded-full bg-white px-3.5 py-2 text-[14px] font-semibold text-[#4a4862] hover:bg-[#e4dfff] hover:text-[#121226]"
                >
                  {o.crumb.replace(/ resume templates$/i, "").replace(/^Resume templates for /, "")}
                </Link>
              </li>
            ))}
          </ul>
        ),
      }}
      sections={c.sections}
      figures={content ? { templates: <TemplateGrid c={c} content={content} /> } : undefined}
      keyFacts={{ afterSection: c.sections[1]?.id ?? c.sections[0].id, title: "Quick rules", lead: "What to keep in mind.", facts: c.quick }}
      faqs={c.faqs}
      aside={{
        label: "Start in minutes",
        title: `Use the ${TEMPLATE_SPECS[first].label} template.`,
        sub: "Import your resume or start from an example. Live preview, switch templates any time.",
        cta: { cta: "use_template", location: `template_category_aside:${c.slug}`, href: startHref(first), label: "Build my resume — free" },
        card: { title: "Already have a resume?", sub: "See what an ATS reads from it first.", href: "/free-ats-check", link: "Free ATS check" },
      }}
      related={c.related}
      reading={c.reading}
      finalCta={{
        title: "Pick a template. Fill it in. Download.",
        sub: "The Classic template downloads as a PDF free with an account.",
        cta: "build_resume",
        location: `template_category_footer:${c.slug}`,
        href: startHref(first),
        label: "Build my resume — free",
      }}
    />
  );
}
