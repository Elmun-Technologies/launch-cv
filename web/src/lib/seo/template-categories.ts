/**
 * Content for the /resume-templates/[category] landing pages: one page per
 * search intent ("ATS resume template", "simple resume template", "resume
 * template Word"...). Each page shows the templates that fit that intent,
 * rendered with the builder's own preview, and plain advice. No statistics,
 * no invented claims; names and companies in samples are made up.
 *
 * Cannibalization: "harvard resume template" is owned by the blog post
 * harvard-resume-template-vs-google-docs, and "resume format" by
 * /resume-format, so neither gets a page here; pages link to them instead.
 */

import type { GuideSection } from "@/components/site/seo/guide-page";
import type { FaqItem } from "@/lib/faq-ld";
import type { TemplateStyle } from "@/lib/resume-templates";
import type { ResumeContent } from "@/types/resume";

export const TEMPLATE_CATEGORIES_PUBLISHED = "2026-12-16";
export const TEMPLATE_CATEGORIES_UPDATED = "2026-12-16";

export type TemplateCategory = {
  slug: string;
  /** Short name for breadcrumbs, chips and footer links. */
  crumb: string;
  /** <title>, at most 60 characters (fitTitle adds nothing when long). */
  metaTitle: string;
  description: string;
  keywords: string[];
  /** H1, ink part and grey part. */
  title: string;
  muted: string;
  lead: string;
  /** Templates shown on this page, best fit first. The first one is the default CTA. */
  templates: TemplateStyle[];
  /** Why each template fits this intent (overrides the generic note). */
  fit: Partial<Record<TemplateStyle, string>>;
  /** Sample content: a resume example slug, or the built-in student sample. */
  sample: string | "student";
  quick: string[];
  sections: GuideSection[];
  faqs: FaqItem[];
  /** Guides and examples to link to (internal paths). */
  related: { href: string; t: string; d: string }[];
  /** Blog post slugs to read next. */
  reading?: string[];
};

/** A made-up new-graduate resume for the student page (no matching role example exists). */
export const STUDENT_SAMPLE: ResumeContent = {
  contact: {
    fullName: "Jordan Lee",
    email: "jordan.lee@email.com",
    phone: "(614) 555-0187",
    location: "Columbus, OH",
    links: ["linkedin.com/in/jordanlee"],
  },
  headline: "Marketing graduate seeking an entry-level marketing role",
  summary:
    "Recent marketing graduate with two internships in social media and email marketing. Comfortable with analytics, writing and running small campaigns end to end.",
  education: [
    {
      id: "ed1",
      school: "Ohio State University",
      degree: "B.S. Marketing, minor in Statistics",
      start: "2022",
      end: "May 2026",
      gpa: "3.6",
      achievements: ["Dean's List, 5 semesters", "Capstone: email re-engagement plan for a local nonprofit"],
    },
  ],
  experience: [
    {
      id: "x1",
      company: "Brightline Outdoor Co.",
      role: "Marketing Intern",
      start: "Jun 2025",
      end: "Aug 2025",
      location: "Columbus, OH",
      bullets: [
        { id: "b1", text: "Wrote and scheduled 40 social posts across Instagram and LinkedIn over 10 weeks", evidenceIds: [] },
        { id: "b2", text: "Built a weekly engagement report in Google Sheets used by the marketing lead", evidenceIds: [] },
      ],
    },
    {
      id: "x2",
      company: "Campus Recreation",
      role: "Student Communications Assistant",
      start: "Sep 2023",
      end: "May 2026",
      bullets: [
        { id: "b3", text: "Drafted the monthly newsletter sent to student members", evidenceIds: [] },
        { id: "b4", text: "Redesigned event flyers and the intramural sign-up page", evidenceIds: [] },
      ],
    },
  ],
  skills: ["Google Analytics", "Mailchimp", "Canva", "Excel", "Copywriting", "Social media scheduling"],
  evidence: [],
};

const toEditor = "[resume builder](/features/resume-builder)";

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    slug: "ats",
    crumb: "ATS resume templates",
    metaTitle: "ATS Resume Templates (2026) — Free, ATS-Friendly Designs",
    description:
      "ATS-friendly resume templates that parsing software reads correctly: one column, standard headings, real text. Nine designs, live preview, free Classic PDF.",
    keywords: ["ats resume template", "ats friendly resume template", "ats friendly resume", "ats resume template free", "applicant tracking system resume template"],
    title: "ATS resume templates.",
    muted: "Designs the software reads the way you wrote them.",
    lead: "Every template here is built the way applicant tracking systems expect: one reading column, standard section names and real, selectable text. Pick a look; the structure underneath is the same.",
    templates: ["classic", "professional", "modern", "timeline", "harvard", "compact"],
    fit: {
      classic: "The safest choice when you don't know which ATS the employer uses.",
      professional: "Dates on the right edge, where recruiters scan for them, still in one text column.",
      modern: "A touch of color in the headings; the text underneath stays plain.",
      timeline: "Dates sit in a narrow left column but read before each job, so parsers keep them together.",
    },
    sample: "software-engineer",
    quick: [
      "Use one reading column: no sidebars, text boxes or tables for content",
      "Keep standard headings: Summary, Experience, Education, Skills",
      "Put contact details in the body, not in the page header or footer",
      "Use real text, never an image of your resume",
      "Match the job post's wording for skills you actually have",
    ],
    sections: [
      {
        id: "templates",
        title: "ATS-friendly templates to start from",
        body: [
          "These templates differ in typography, color and where the dates sit. They don't differ in what an applicant tracking system sees: a single column of text, read top to bottom, with headings it recognizes.",
        ],
        figure: "templates",
      },
      {
        id: "what-makes",
        title: "What makes a resume template ATS-friendly",
        body: [
          "An ATS turns your file into fields: name, contact details, job titles, dates, schools, skills. It does that by reading the text in order and looking for familiar section names. A template is ATS-friendly when it makes that job easy:",
          "- **One reading column.** Two-column layouts can be read straight across, so a line from the sidebar ends up glued to a line from your work history.\n- **Standard section names.** \"Experience\" and \"Education\" get recognized; \"My journey\" may not.\n- **Real text.** Every word should be selectable in the PDF. Text inside images, icons or charts is invisible to the parser.\n- **No tables or text boxes for content.** Contact details inside a table cell or a header box are a common reason an ATS misses the email or phone.\n- **Common fonts.** Fonts that embed cleanly keep accented and non-Latin names intact.",
          "Design still matters for the person who reads it next, which is why a simple layout can still use color, a bold name band or right-aligned dates.",
        ],
      },
      {
        id: "how-to-check",
        title: "How to check a template before you send it",
        body: [
          "The quickest test: open your PDF, select all the text and paste it into a plain text editor. If the order reads naturally (your name, contact details, then each job with its dates), most parsers will read it the same way. If lines from different places are interleaved, the layout is the problem.",
          "For a fuller picture, run the file through the [free ATS check](/free-ats-check). It shows what parsing software extracts, flags columns, tables and missing dates, and gives a fix for each issue.",
        ],
      },
      {
        id: "content",
        title: "The template is the easy part",
        body: [
          "A clean template gets your resume read; it doesn't get you shortlisted. What moves a recruiter is the content: a short summary aimed at the role, bullets that show results, and the skills the job post asks for, in the post's own words.",
          `Build yours in the ${toEditor} with a live preview, then compare it with a specific job post using [job description matching](/features/jd-alignment) to find the keywords you're missing. The [resume keywords guide](/resume-keywords) explains how to add them without stuffing.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Are these templates really ATS-friendly?",
        a: "Yes. All of them export one column of real text with standard headings, and the PDF embeds its fonts. You can check any file you make with the free ATS check, which shows what parsing software reads from it.",
      },
      {
        q: "Is a PDF or Word file better for an ATS?",
        a: "Modern applicant tracking systems read both. Send the PDF unless the posting asks for .docx; it keeps your layout exactly as you designed it. Word download comes with any paid plan.",
      },
      {
        q: "Can an ATS read color?",
        a: "Color doesn't affect parsing; the software reads the text, not its color. Keep color to headings and accents, and make sure the text is dark enough to print well in black and white.",
      },
      {
        q: "Are two-column resume templates bad for ATS?",
        a: "They are riskier. Some parsers read a two-column page straight across, mixing lines from both columns. A one-column layout avoids the problem entirely, which is why every template here uses one.",
      },
      {
        q: "Is the ATS template free?",
        a: "The Classic template downloads as a PDF free with an account. The other templates and the Word file come with any paid plan, starting with a 7-day pass with no auto-renewal.",
      },
    ],
    related: [
      { href: "/free-ats-check", t: "Free ATS check", d: "See what parsing software reads from your resume." },
      { href: "/what-is-a-good-ats-score", t: "What is a good ATS score", d: "How scores work and what to aim for." },
      { href: "/resume-keywords", t: "Resume keywords", d: "Find and use the words a job post asks for." },
      { href: "/ats", t: "ATS guides by vendor", d: "Workday, Greenhouse, Lever, iCIMS and more." },
    ],
    reading: ["how-to-write-an-ats-friendly-resume", "what-is-ats-and-how-does-it-work"],
  },
  {
    slug: "simple",
    crumb: "Simple resume templates",
    metaTitle: "Simple Resume Templates — Clean, Minimalist & Free",
    description:
      "Simple, clean resume templates with plenty of white space and nothing to distract from your experience. Minimalist designs that read well and pass ATS.",
    keywords: ["simple resume template", "basic resume template", "clean resume template", "minimalist resume template", "plain resume template"],
    title: "Simple resume templates.",
    muted: "Clean layouts that let your experience do the talking.",
    lead: "A simple template is the right call for most jobs: it's quick to read, easy to scan and safe with applicant tracking software. These three keep decoration to a minimum without looking bare.",
    templates: ["minimal", "classic", "compact"],
    fit: {
      minimal: "No rules and generous spacing. The quietest design here.",
      classic: "One solid rule under each heading gives structure without decoration.",
      compact: "Simple and dense, for when you need everything on one page.",
    },
    sample: "administrative-assistant",
    quick: [
      "One font, two or three sizes, black or one dark color",
      "Clear headings and consistent spacing do more than graphics",
      "Leave white space between jobs so each one stands apart",
      "Simple isn't sparse: keep results and numbers in your bullets",
    ],
    sections: [
      {
        id: "templates",
        title: "Simple templates to start from",
        body: ["All three are plain on purpose. Your name, your work and your skills, in an order a recruiter expects."],
        figure: "templates",
      },
      {
        id: "why-simple",
        title: "Why simple resumes work",
        body: [
          "Recruiters skim. A plain layout puts job titles, companies and dates where the eye looks for them, with nothing competing for attention. It also prints cleanly, looks the same on every screen, and gives applicant tracking software one column of text to read.",
          "Simple doesn't mean generic. The design stays quiet so the content can be specific: a summary written for the role, bullets that start with a strong verb and end with a result, and skills that match the job post.",
        ],
      },
      {
        id: "how-to",
        title: "How to keep a simple resume from looking empty",
        body: [
          "- **Use a short headline under your name.** \"Office administrator, 6 years in healthcare\" tells the reader who you are before they read a line.\n- **Write results, not duties.** \"Cut supply costs 12% by consolidating vendors\" fills space better than a list of tasks. Our [action verbs list](/resume-action-verbs) helps with the first word.\n- **Group your skills.** A single line of the tools and skills the job asks for reads better than a long, scattered list.\n- **Stop at one page if you can.** Under about ten years of experience, one page is usually enough. The [resume length guide](/resume-length) covers when two pages make sense.",
        ],
      },
      {
        id: "build",
        title: "Build it in minutes",
        body: [
          `Pick a template above to open the ${toEditor}. Import the resume you already have (PDF or Word) and every section fills in, or start from one of our [resume examples](/resume-examples). You can switch between templates at any time; your content stays the same.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Is a simple resume template better than a creative one?",
        a: "For most jobs, yes. Simple layouts are faster to scan and safer with applicant tracking software. A creative design can help in fields where the resume itself shows your design skill, but even there a clean layout plus a portfolio link usually works better.",
      },
      {
        q: "What's the difference between simple and minimalist?",
        a: "In practice very little. Minimalist templates go a step further on white space and drop rules and color entirely; our Minimal template is that style.",
      },
      {
        q: "Can a simple resume still use color?",
        a: "Yes, sparingly. A dark accent on your name or headings is enough. The Modern and Professional templates let you pick an accent color while keeping the layout plain.",
      },
      {
        q: "Are these simple templates free?",
        a: "The Classic template downloads as a PDF free with an account. Minimal, Compact and the Word file come with any paid plan.",
      },
    ],
    related: [
      { href: "/how-to-write-a-resume", t: "How to write a resume", d: "Section by section, with examples." },
      { href: "/resume-length", t: "Resume length", d: "One page or two, and how to cut." },
      { href: "/resume-action-verbs", t: "Resume action verbs", d: "Strong first words for every bullet." },
      { href: "/resume-examples", t: "Resume examples", d: "Written examples for 88 jobs." },
    ],
  },
  {
    slug: "professional",
    crumb: "Professional resume templates",
    metaTitle: "Professional Resume Templates (2026) — Free & ATS-Friendly",
    description:
      "Professional resume templates for corporate, office and management jobs. Polished, conservative designs with clear structure that pass applicant tracking systems.",
    keywords: ["professional resume template", "professional resume templates", "corporate resume template", "business resume template", "professional cv template"],
    title: "Professional resume templates.",
    muted: "Polished, conservative and easy to scan.",
    lead: "For corporate, office and management roles, a professional template signals the right things before anyone reads a word: order, clarity and attention to detail. These are built for that.",
    templates: ["professional", "classic", "executive", "modern"],
    fit: {
      professional: "A strong rule under your name and right-aligned dates. Our most corporate look.",
      classic: "Uppercase headings and solid rules. Works in every industry.",
      executive: "Serif type and a centered header for a more formal tone.",
      modern: "Professional with a little color, for tech and marketing teams.",
    },
    sample: "project-manager",
    quick: [
      "Lead with a two- or three-line summary aimed at the role",
      "Most recent job first, with month and year for every date",
      "Three to five bullets per recent role, each with a result",
      "Keep color dark and limited to headings or your name",
    ],
    sections: [
      {
        id: "templates",
        title: "Professional templates to start from",
        body: ["Each one is conservative enough for a bank or a law firm and clean enough for a startup."],
        figure: "templates",
      },
      {
        id: "what-professional",
        title: "What makes a resume look professional",
        body: [
          "It's mostly consistency. Every date in the same format, every job laid out the same way, the same spacing between sections. Readers notice inconsistency long before they notice a font.",
          "- **Clear hierarchy.** Your name is the largest text, job titles are bold, dates and locations are lighter.\n- **Predictable order.** Summary, experience, education, skills. Recruiters know where to look.\n- **Restraint.** One font family, one accent color at most, no photos or graphics in the US.\n- **Specific content.** Numbers, scope and outcomes read as professional; buzzwords don't.",
        ],
      },
      {
        id: "sections",
        title: "Sections a professional resume needs",
        body: [
          "Contact details, a short summary, work experience, education and skills cover almost every corporate role. Add certifications if your field values them (PMP, CPA, SHRM) and a short achievements section if you have awards or promotions worth calling out.",
          "Not sure which order fits your history? The [resume format guide](/resume-format) compares chronological, hybrid and functional layouts, and [resume summary examples](/resume-summary-examples) show how to open strong.",
        ],
      },
      {
        id: "build",
        title: "From template to finished resume",
        body: [
          `Choose a template above to open the ${toEditor}. Import your current resume or start from an example for your job, then match it to a specific posting to see which keywords are missing. The preview is exactly what the PDF will look like.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Which professional template should I choose?",
        a: "Professional for corporate and management roles, Classic if you want the most neutral option, Executive for senior, finance or legal roles where a more formal tone fits, and Modern for tech or marketing teams.",
      },
      {
        q: "Should a professional resume include a photo?",
        a: "Not for jobs in the US, the UK or Canada, where photos are uncommon and can invite bias. Some countries in Europe and Asia still expect one; follow the norm where you apply.",
      },
      {
        q: "How long should a professional resume be?",
        a: "One page for most people with under about ten years of experience, two pages for longer careers or roles with a lot of relevant detail. Never pad to fill space.",
      },
      {
        q: "Can I use these templates for free?",
        a: "The Classic template downloads as a PDF free with an account. Professional, Executive, Modern and the Word file come with any paid plan.",
      },
    ],
    related: [
      { href: "/resume-format", t: "Resume format", d: "Chronological, hybrid or functional." },
      { href: "/resume-summary-examples", t: "Resume summary examples", d: "Openers for every job." },
      { href: "/resume-examples/project-manager", t: "Project manager resume", d: "A finished example to adapt." },
      { href: "/resume-examples/operations-manager", t: "Operations manager resume", d: "A finished example to adapt." },
    ],
  },
  {
    slug: "modern",
    crumb: "Modern resume templates",
    metaTitle: "Modern Resume Templates — Stylish, Free & ATS-Friendly",
    description:
      "Modern resume templates with color, a bold header or a timeline layout, all still one column of real text that applicant tracking systems read correctly.",
    keywords: ["modern resume template", "modern resume", "stylish resume template", "contemporary resume template", "modern resume design"],
    title: "Modern resume templates.",
    muted: "Color and character, without breaking the ATS.",
    lead: "Modern doesn't have to mean two columns, icons and skill bars, the things that most often break applicant tracking software. These templates get their look from color, a bold header and smart date placement instead.",
    templates: ["bold", "modern", "timeline", "professional"],
    fit: {
      bold: "Your name on a solid color band. The most eye-catching design here.",
      modern: "Colored headings and light rules. Modern, but quiet.",
      timeline: "Dates in a left column, so your career reads like a timeline.",
      professional: "Clean and corporate, with an accent color of your choice.",
    },
    sample: "marketing-manager",
    quick: [
      "Get the modern look from color and type, not columns or graphics",
      "Pick one accent color and use it for the name and headings only",
      "Skip skill bars and ratings: they mean nothing to a recruiter or an ATS",
      "Keep dark text on a white page so it prints well",
    ],
    sections: [
      {
        id: "templates",
        title: "Modern templates to start from",
        body: ["Every one of these lets you choose an accent color: navy, blue, teal, green, violet, burgundy or charcoal."],
        figure: "templates",
      },
      {
        id: "modern-vs-ats",
        title: "Modern design that still passes the ATS",
        body: [
          "Many modern templates online use a sidebar for contact details and skills, icons instead of headings and bars to rate skills. They look good in a preview and fail in practice: parsers can read across both columns and merge lines, skip text inside graphics and ignore ratings entirely.",
          "These templates take a different route. The color band behind your name is a background, the text on it is real text. The timeline's date column is read before each job, so dates stay attached to the right role. Underneath, it's the same single column every ATS handles.",
        ],
      },
      {
        id: "who",
        title: "Who a modern template suits",
        body: [
          "Marketing, sales, product, design-adjacent and tech roles, startups and agencies: places where a little personality is welcome. For conservative fields like law, finance or government, a [professional template](/resume-templates/professional) is the safer choice.",
          "If you're a designer, your portfolio carries your design skill; the resume's job is to be clear. See our [graphic designer](/resume-examples/graphic-designer) and [UX designer](/resume-examples/ux-designer) examples.",
        ],
      },
      {
        id: "build",
        title: "Make it yours",
        body: [
          `Pick a template and a color, then fill it in with a live preview in the ${toEditor}. Switch templates any time; your content carries over. When you're done, run the [free ATS check](/free-ats-check) to see what parsing software reads.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Are modern resume templates ATS-friendly?",
        a: "Many are not, because they rely on two columns, icons and text boxes. These are: one column of real text with standard headings. The color and the header band don't affect what the parser reads.",
      },
      {
        q: "What colors work best on a resume?",
        a: "Dark, muted colors such as navy, teal, green or burgundy. They look professional on screen and stay readable when printed in black and white. Avoid light or neon colors for text.",
      },
      {
        q: "Should I use a modern template for a conservative industry?",
        a: "Usually not. For law, finance, government or academia, a classic or professional layout fits expectations better. Keep the modern look for marketing, sales, tech and creative-adjacent roles.",
      },
      {
        q: "Are these templates free?",
        a: "Every template has a free live preview. The Classic template downloads as a PDF free; Bold, Modern, Timeline, Professional and the Word file come with any paid plan.",
      },
    ],
    related: [
      { href: "/resume-templates/ats", t: "ATS resume templates", d: "Why one column matters." },
      { href: "/resume-examples/marketing-manager", t: "Marketing manager resume", d: "A finished example to adapt." },
      { href: "/resume-examples/social-media-manager", t: "Social media manager resume", d: "A finished example to adapt." },
      { href: "/skills-for-resume", t: "Skills for a resume", d: "Which skills to list, and how to prove them." },
    ],
  },
  {
    slug: "word",
    crumb: "Resume templates for Word",
    metaTitle: "Resume Template for Word (.docx) — Free Builder & Download",
    description:
      "Resume templates you can download as a Word (.docx) file: fill them in with a live preview, then download PDF or Word. Opens in Microsoft Word and Google Docs.",
    keywords: ["resume template word", "word resume template", "microsoft word resume template", "resume template docx", "resume template google docs"],
    title: "Resume templates for Word.",
    muted: "Build it with a live preview, download a .docx.",
    lead: "Formatting a resume in Word by hand means fighting tabs, bullets and spacing. Build it here instead, then download a clean .docx that opens in Microsoft Word, Google Docs or Pages, ready to edit.",
    templates: ["classic", "professional", "harvard", "modern"],
    fit: {
      classic: "The most common Word resume layout, with clean bullets and rules.",
      professional: "Dates align to the right margin with a tab stop, the way a careful Word user would set it.",
      harvard: "Serif type and a centered header, the university career-office format.",
      modern: "Colored headings that carry over into the Word file.",
    },
    sample: "office-manager",
    quick: [
      "The .docx uses real Word headings, bullets and tab stops, no tables",
      "Opens in Microsoft Word, Google Docs, LibreOffice and Pages",
      "Send the PDF unless a posting asks for .docx",
      "Keep editing in the builder so the preview and both files stay in sync",
    ],
    sections: [
      {
        id: "templates",
        title: "Templates that download as Word",
        body: [
          "Each template exports to .docx with its font, accent color, header style and date placement. The Timeline template's left date column becomes right-aligned dates in Word, because Word would need a table for it and tables trip up applicant tracking systems.",
        ],
        figure: "templates",
      },
      {
        id: "why-builder",
        title: "Why build it here instead of in Word",
        body: [
          "- **No formatting fights.** Bullets, spacing and alignment are set for you, so adding a job never breaks the layout.\n- **Live preview.** You see the finished page as you type, and you can switch templates without retyping anything.\n- **Both formats.** Download a PDF to send and a .docx to keep editing or to upload where a posting asks for Word.\n- **Help with content.** Check it against a job post, rewrite weak bullets and see an ATS score before you apply.",
        ],
      },
      {
        id: "google-docs",
        title: "Using the file in Google Docs",
        body: [
          "Upload the .docx to Google Drive and open it with Google Docs. Headings, bullets and the right-aligned dates come through as normal Docs formatting, so you can edit it there and download it again as PDF or Word. Our post on [Harvard resume templates and Google Docs](/blog/harvard-resume-template-vs-google-docs) covers the trade-offs in more detail.",
        ],
      },
      {
        id: "pdf-or-word",
        title: "PDF or Word: which should you send?",
        body: [
          "Send a PDF by default: it looks the same on every device and every applicant tracking system reads it. Send the .docx when the posting or the recruiter asks for Word, or when a staffing agency wants to edit it before passing it on.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I download my resume as a Word document?",
        a: "Yes. The editor downloads your resume as a PDF or a Word (.docx) file in the template you chose. Word download comes with any paid plan; the Classic PDF is free.",
      },
      {
        q: "Will the Word file work with applicant tracking systems?",
        a: "Yes. It uses real Word headings, bullet lists and tab stops, with no tables or text boxes, so applicant tracking systems that ask for .docx read it the same way they read the PDF.",
      },
      {
        q: "Does it work in Google Docs?",
        a: "Yes. Upload the .docx to Google Drive and open it with Google Docs. You can edit it there and download it again as PDF or Word.",
      },
      {
        q: "Can I edit the Word file after downloading?",
        a: "Yes, it's a normal .docx. If you plan more changes, edit in the builder and download again so the preview, the PDF and the Word file stay the same.",
      },
    ],
    related: [
      { href: "/resume-templates/simple", t: "Simple resume templates", d: "Clean layouts for any job." },
      { href: "/cover-letter-template", t: "Cover letter template", d: "Free to copy or download as Word." },
      { href: "/resume-format", t: "Resume format", d: "Which layout fits your history." },
      { href: "/resume-examples/office-manager", t: "Office manager resume", d: "A finished example to adapt." },
    ],
    reading: ["harvard-resume-template-vs-google-docs"],
  },
  {
    slug: "one-page",
    crumb: "One-page resume templates",
    metaTitle: "One-Page Resume Templates — Fit Everything on One Page",
    description:
      "One-page resume templates with tight, readable spacing for students, career changers and anyone with under ten years of experience. Free live preview.",
    keywords: ["one page resume template", "1 page resume template", "single page resume template", "one page resume", "compact resume template"],
    title: "One-page resume templates.",
    muted: "Everything that matters, on a single page.",
    lead: "Most recruiters prefer one page unless your experience genuinely needs more. These templates are set up to fit a full history on one page without shrinking the text into something nobody wants to read.",
    templates: ["compact", "minimal", "classic"],
    fit: {
      compact: "Smaller type, tighter spacing and dates on the right. Built for one page.",
      minimal: "No rules between sections saves vertical space without feeling cramped.",
      classic: "Fits one page easily when you have under about seven years of experience.",
    },
    sample: "data-analyst",
    quick: [
      "Cut older jobs to one line or drop them after about 10 to 15 years",
      "Three to five bullets for recent roles, one or two for older ones",
      "Merge short sections: certifications can sit under education",
      "Don't go below about 9 pt type or shrink the margins to nothing",
    ],
    sections: [
      {
        id: "templates",
        title: "Templates built to fit one page",
        body: ["The live preview shows a real page as you type, so you can see the moment something spills onto page two."],
        figure: "templates",
      },
      {
        id: "who",
        title: "Who should use a one-page resume",
        body: [
          "Students, recent graduates, career changers and most people with under about ten years of experience. A page forces you to keep the strongest, most relevant points, which is what a recruiter wanted anyway.",
          "Two pages are fine for long careers, senior roles, or jobs where detail matters (engineering projects, clinical rotations, publications). The [resume length guide](/resume-length) covers the trade-off.",
        ],
      },
      {
        id: "how-to-fit",
        title: "How to fit your resume on one page",
        body: [
          "- **Edit before you shrink.** Remove duties anyone in the role would do, and keep the results only you achieved.\n- **Trim old roles.** Jobs from more than about ten years ago rarely need bullets; a title, company and dates is enough.\n- **Tighten the summary.** Two or three lines, aimed at the job.\n- **Combine small sections.** Put a single certification under education, and fold a one-line achievements section into your experience.\n- **Then switch to Compact.** If it still runs over, the Compact template saves several lines without hurting readability.",
        ],
      },
      {
        id: "build",
        title: "Try it with your own resume",
        body: [
          `Import your current resume into the ${toEditor} and switch between templates to see which one fits on a page. The [bullet point generator](/tools/resume-bullet-point-generator) helps rewrite long bullets into short, results-first lines.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Should my resume be one page?",
        a: "If you have under about ten years of experience, usually yes. Longer careers and senior roles can use two pages. What matters is that every line earns its place.",
      },
      {
        q: "What's the smallest font size I should use?",
        a: "Around 9 to 10 pt for body text in most fonts. Below that, a resume gets hard to read on paper. Our Compact template uses 9 pt with tighter spacing so it stays legible.",
      },
      {
        q: "Is it OK to make the margins smaller?",
        a: "A little. Half an inch is the practical minimum; anything smaller looks crowded and can get cut off when printed.",
      },
      {
        q: "Are the one-page templates free?",
        a: "The Classic template downloads as a PDF free with an account. Compact, Minimal and the Word file come with any paid plan.",
      },
    ],
    related: [
      { href: "/resume-length", t: "Resume length", d: "One page or two, and how to cut." },
      { href: "/tools/resume-bullet-point-generator", t: "Bullet point generator", d: "Shorter, stronger bullets." },
      { href: "/tools/resume-word-counter", t: "Resume word counter", d: "Check length before you send." },
      { href: "/resume-examples/data-analyst", t: "Data analyst resume", d: "A finished one-page example." },
    ],
  },
  {
    slug: "student",
    crumb: "Student resume templates",
    metaTitle: "Student & Entry-Level Resume Templates (No Experience)",
    description:
      "Resume templates for students, new grads and entry-level jobs: education first, room for internships, projects and activities. Free live preview and Classic PDF.",
    keywords: [
      "student resume template",
      "college student resume template",
      "entry level resume template",
      "resume template no experience",
      "first resume template",
      "high school student resume template",
    ],
    title: "Student and entry-level resume templates.",
    muted: "For a first job, an internship or a new career.",
    lead: "When you don't have much work history yet, the template should put your education, projects and activities where they help most. These do, and they keep the clean structure employers and applicant tracking systems expect.",
    templates: ["harvard", "classic", "modern"],
    fit: {
      harvard: "Education first, serif type and dates on the right: the format university career offices recommend.",
      classic: "Neutral and safe for internships, part-time jobs and graduate programs.",
      modern: "A little color for marketing, design-adjacent and tech internships.",
    },
    sample: "student",
    quick: [
      "Put education first while it's your strongest qualification",
      "Count internships, part-time jobs, volunteering and campus roles as experience",
      "Add a projects section for coursework, capstones or personal projects",
      "Include GPA if it's 3.5 or higher, or if the employer asks",
      "One page is almost always enough",
    ],
    sections: [
      {
        id: "templates",
        title: "Templates for students and new grads",
        body: ["Shown with a made-up new graduate's resume, so you can see how a short history fills the page."],
        figure: "templates",
      },
      {
        id: "what-to-include",
        title: "What to include when you don't have much experience",
        body: [
          "Experience isn't only full-time jobs. Employers hiring for entry-level roles look for evidence you can show up, learn quickly and get things done. That evidence can come from:",
          "- **Internships and part-time jobs**, even unrelated ones: retail, food service and tutoring all show reliability and customer skills.\n- **Campus roles**: student government, clubs, teaching assistant, residence life.\n- **Projects**: class projects, a capstone, something you built or organized on your own.\n- **Volunteering**, especially with a responsibility you can describe.\n- **Skills and certifications** the job post mentions: software, languages, a first-aid or food-safety certificate.",
          "Write each one like a job: what you did, and what came of it. \"Organized a 3-day charity drive that collected 400 items\" says more than \"Volunteer.\"",
        ],
      },
      {
        id: "order",
        title: "Section order for a student resume",
        body: [
          "Contact details, a one- or two-line objective or summary, education, experience (including internships), projects or activities, then skills. Once you have a year or two of full-time work, move experience above education. The [resume format guide](/resume-format) explains the options, and the [resume summary examples](/resume-summary-examples) include entry-level openers.",
        ],
      },
      {
        id: "build",
        title: "Build your first resume",
        body: [
          `Pick a template above to open the ${toEditor}. It walks you through each section with a live preview. When you find a job you want, paste the post into [job description matching](/features/jd-alignment) to see which skills to highlight.`,
        ],
      },
    ],
    faqs: [
      {
        q: "What should a student put on a resume with no experience?",
        a: "Education, internships, part-time jobs, volunteering, campus roles, projects and relevant skills. Describe each with what you did and the result, the same way you would a full-time job.",
      },
      {
        q: "Should I include my GPA?",
        a: "Include it if it's 3.5 or higher, if the employer asks for it, or if you're applying to fields that screen on it, such as finance or consulting. Otherwise leave it off.",
      },
      {
        q: "Should I use an objective or a summary?",
        a: "Either works at entry level. Keep it to one or two lines that name the kind of role you want and what you bring, and change it for each application.",
      },
      {
        q: "Is the student template free?",
        a: "The Classic template downloads as a PDF free with an account. Harvard, Modern and the Word file come with any paid plan, starting with a 7-day pass.",
      },
    ],
    related: [
      { href: "/how-to-write-a-resume", t: "How to write a resume", d: "Section by section, with examples." },
      { href: "/skills-for-resume", t: "Skills for a resume", d: "Which skills to list, and how to prove them." },
      { href: "/resume-references", t: "Resume references", d: "Who to ask and how to list them." },
      { href: "/cover-letter-template", t: "Cover letter template", d: "A first cover letter, step by step." },
    ],
    reading: ["harvard-resume-template-vs-google-docs"],
  },
  {
    slug: "executive",
    crumb: "Executive resume templates",
    metaTitle: "Executive Resume Templates — For Senior & C-Level Roles",
    description:
      "Executive resume templates for directors, VPs and C-level leaders: formal, understated designs that put scope, results and leadership up front. ATS-friendly.",
    keywords: ["executive resume template", "senior executive resume template", "c level resume template", "director resume template", "senior manager resume template"],
    title: "Executive resume templates.",
    muted: "Understated design for senior leaders.",
    lead: "At senior level, the resume should look as considered as the career it describes. These templates are formal and quiet, so the scope of your roles and the results you delivered carry the page.",
    templates: ["executive", "professional", "harvard", "classic"],
    fit: {
      executive: "Serif type and a centered header. Formal without decoration.",
      professional: "A strong rule under your name and right-aligned dates, with an accent color.",
      harvard: "Traditional and academic; good for board, nonprofit and higher-education roles.",
      classic: "The neutral option for any industry.",
    },
    sample: "operations-manager",
    quick: [
      "Open with a summary of scope: team size, budget, markets, stage",
      "Lead each role with the result, then how you got it",
      "Two pages is normal at executive level",
      "Show the last 10 to 15 years in detail; summarize earlier roles",
      "Keep design restrained: serif or classic type, one dark accent",
    ],
    sections: [
      {
        id: "templates",
        title: "Executive templates to start from",
        body: ["Each one keeps decoration to a minimum. At this level, restraint reads as confidence."],
        figure: "templates",
      },
      {
        id: "what-different",
        title: "What's different about an executive resume",
        body: [
          "A senior resume is read for scope and impact: how big the remit was, what changed because you were there, and whether that matches the role. That changes how you write it:",
          "- **A real summary.** Three or four lines on the kind of leader you are, the scale you've worked at and the outcomes you're known for.\n- **Results first.** \"Grew EMEA revenue from $40M to $65M in three years\" before the list of initiatives that got you there.\n- **Scope on every role.** Team size, budget, number of sites or markets, reporting line.\n- **Board and advisory roles**, publications and speaking, if they're relevant.",
        ],
      },
      {
        id: "length",
        title: "Length and history",
        body: [
          "Two pages is normal for executives. Cover the last 10 to 15 years in detail and compress earlier roles into a short \"Earlier career\" list of titles and companies. Dates on degrees are optional at this stage. The [resume length guide](/resume-length) has more on what to cut.",
        ],
      },
      {
        id: "build",
        title: "Write it with a live preview",
        body: [
          `Choose a template above to open the ${toEditor}, import your current resume and refine it section by section. To tailor it for a specific search, compare it with the role description using [job description matching](/features/jd-alignment).`,
        ],
      },
    ],
    faqs: [
      {
        q: "How long should an executive resume be?",
        a: "Two pages is standard. Three can work for very long careers or academic leadership roles, but most search firms prefer two tight pages.",
      },
      {
        q: "Do executive resumes go through an ATS?",
        a: "Often, yes, especially at larger companies and through recruiters' systems. These templates use one column of real text with standard headings, so they parse cleanly.",
      },
      {
        q: "Should I include a photo or a logo?",
        a: "No, for US, UK and Canadian roles. Keep the design understated; let the content show seniority.",
      },
      {
        q: "Are executive templates free?",
        a: "The Classic template downloads as a PDF free with an account. Executive, Professional, Harvard and the Word file come with any paid plan.",
      },
    ],
    related: [
      { href: "/resume-templates/professional", t: "Professional resume templates", d: "Corporate and management roles." },
      { href: "/resume-summary-examples", t: "Resume summary examples", d: "Openers for senior roles." },
      { href: "/resume-examples/operations-manager", t: "Operations manager resume", d: "A finished example to adapt." },
      { href: "/resume-examples/financial-analyst", t: "Financial analyst resume", d: "A finished example to adapt." },
    ],
  },
];

export function getTemplateCategory(slug: string): TemplateCategory | undefined {
  return TEMPLATE_CATEGORIES.find((c) => c.slug === slug);
}
