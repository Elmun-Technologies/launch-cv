/**
 * Blog posts written ahead of time. prisma/seed-cms.ts inserts each one once
 * (create-only) on deploy: a post dated in the future is stored as "scheduled"
 * and goes live at 09:00 Tashkent on its date; a post whose date has passed is
 * published at once. After that the DB row is the source of truth — edit
 * published posts in the admin panel, not here.
 *
 * Rules for posts added here:
 * - Each targets one real search query that has no dedicated page on the site.
 * - Original advice and examples; no statistics without a source; no fake quotes.
 * - Link to the matching guide or tool where it genuinely helps the reader.
 * - Never add a queued slug to a guide's `reading` list before its date.
 */

import type { BlogPost } from "@/lib/blog-posts";

const AUTHOR: BlogPost["author"] = {
  name: "Nazir Elmurodov",
  role: "Founder, LaunchCV",
  bio: "Nazir founded LaunchCV after watching qualified candidates get filtered out by applicant tracking systems. He writes about resume optimization, ATS parsing, and running a modern job search.",
};

export const QUEUED_POSTS: BlogPost[] = [
  {
    slug: "resume-date-format",
    coverImage: "/images/product/resume-templates.svg",
    coverAlt: "A resume experience section with job dates written in one consistent month-and-year format, aligned on the right.",
    title: "How to Format Dates on a Resume (With Examples)",
    seoTitle: "Resume Date Format: How to Write Dates on a Resume",
    description:
      "Which date format to use on a resume, how to write current jobs, short stints, gaps, education and certifications, and the formatting mistakes that confuse ATS parsers.",
    seoDescription:
      "The resume date format recruiters and ATS read best: Month YYYY – Month YYYY. How to write current roles, overlapping jobs, education and gaps, with examples.",
    date: "2026-12-16",
    readingTime: 4,
    category: "Resume Tips",
    tags: ["resume date format", "dates on resume", "how to write dates on a resume", "resume formatting", "ats resume"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: Month YYYY – Month YYYY",
        body: `For most resumes, write every date as a month and a four-digit year, joined by an en dash:

- **Jan 2023 – Present**
- **March 2020 – December 2022**

That format does two jobs at once. A recruiter can see at a glance how long you stayed, and applicant tracking systems (ATS) can turn it into a start and end date without guessing. Whether you write "Jan" or "January" matters much less than writing it the same way every time.`,
      },
      {
        heading: "Formats that work, and ones to avoid",
        body: `Any of these is fine, as long as you pick one and use it everywhere — experience, education, certifications:

- **Jan 2023 – Present** (short month)
- **January 2023 – Present** (full month)
- **01/2023 – Present** (numeric month)

Avoid these:

- **Year only (2021 – 2023)** for jobs. It can hide a 23-month stint or a 2-month one, and recruiters know it. Years alone are fine for education and older roles, covered below.
- **Seasons ("Summer 2022")**. Parsers often can't read them as dates. Write "June 2022 – August 2022" instead.
- **Day-level dates ("03/14/2021")**. Nobody needs the day, and different countries read 03/04 differently.
- **Mixed formats** — "Jan 2023" in one role and "03/2020" in another. It looks careless, and it's the most common reason a parser gets a date wrong.`,
      },
      {
        heading: "Where to put the dates",
        body: `Put dates on the same line as the job title or company, aligned to the right margin, or on their own line directly under the title. Both read cleanly.

What to avoid is putting dates in a separate column, a table cell, a text box or the page header. Some ATS read tables and columns in an unexpected order, so the dates can end up attached to the wrong job — or dropped. A single-column layout keeps every date next to the role it belongs to. If you're unsure how your current file reads, run it through a [free ATS check](/free-ats-check) and look at what the parser pulled out for each job.`,
      },
      {
        heading: "Current jobs, overlapping roles and short stints",
        body: `- **Current job:** "Jan 2023 – Present". "Present" is clearer than "Current" or "Now", and every parser understands it.
- **Two jobs at once:** list both with their real dates, most recent start first. Overlap is normal for part-time work, freelancing or a side role, and it doesn't need explaining.
- **A job you held for a few months:** keep the months. "June 2024 – September 2024" is honest; hiding it behind "2024" invites the question in the interview anyway.
- **Promotions at one company:** give the company one overall date range, then each title its own dates underneath. We walk through layouts in our guide to [listing multiple positions at the same company](/blog/multiple-positions-same-company-resume).`,
      },
      {
        heading: "Education, certifications and older roles",
        body: `- **Education:** the year you graduated is enough: "B.S. in Accounting, 2019". If you're still studying, write "Expected May 2027".
- **Graduated a long time ago?** You can leave the graduation year off. It's common for experienced candidates who don't want to invite age assumptions, and it's acceptable.
- **Certifications:** the month and year you earned it, plus an expiry date if it lapses: "PMP, issued April 2023". See [how to list certifications on a resume](/blog/certifications-on-resume) for the full format.
- **Roles from 15+ years ago:** you can group them under "Earlier experience" with company and title only, or years only. Most resumes don't need to go further back than 10–15 years — our [resume length guide](/resume-length) covers what to cut.`,
      },
      {
        heading: "What about gaps?",
        body: `Month-and-year dates make gaps visible, and that's fine. A gap of a few months between jobs is ordinary and rarely questioned. For longer gaps, don't switch to year-only dates to hide them — recruiters notice, and it reads as evasive. A short, honest line works better; our guide on [explaining a gap in your resume](/blog/explain-employment-gap-resume) has wording you can adapt.`,
      },
      {
        heading: "Quick checklist before you send it",
        body: `- Every date uses the same format, in every section.
- Each job has a start and an end (or "Present").
- Dates sit next to their role, not in a separate column or table.
- Months are included for jobs; years alone only for education and very old roles.
- Nothing is in the header or footer area of the document.`,
      },
    ],
    faqs: [
      { q: "Should I put months on my resume or just years?", a: "Put months for every job. Years alone can hide how long you stayed, and recruiters know that. Years alone are fine for education and for roles more than 15 years back." },
      { q: "How do I write my current job dates?", a: "Write the start month and year, then \"Present\": \"Jan 2023 – Present\"." },
      { q: "Is 01/2023 or Jan 2023 better on a resume?", a: "Both work for ATS and recruiters. Pick one and use it everywhere; mixing formats is the bigger problem." },
      { q: "Do I need to include my graduation year?", a: "Recent graduates should include it. Experienced candidates can leave it off; that's a common, accepted choice." },
    ],
  },
  {
    slug: "explain-employment-gap-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume showing a short, honest one-line note that explains a career break between two jobs.",
    title: "How to Explain a Gap in Your Resume (With Examples)",
    seoTitle: "How to Explain a Gap in Your Resume (With Examples)",
    description:
      "When a resume gap needs explaining, how to word it on the resume, in a cover letter and in an interview, with examples for caregiving, health, layoffs, study and travel.",
    seoDescription:
      "How to explain an employment gap on your resume: when to address it, one-line examples for common reasons, and what to say if an interviewer asks.",
    date: "2026-12-16",
    readingTime: 4,
    category: "Resume Tips",
    tags: ["employment gap", "resume gap", "career break", "how to explain a gap in employment", "returning to work"],
    author: AUTHOR,
    sections: [
      {
        heading: "Does your gap even need explaining?",
        body: `Not every gap does. A few months between jobs is normal — job searches take time, and most recruiters won't think twice. As a rough rule:

- **Under about six months:** usually nothing to add. Keep your dates honest and move on.
- **Six months to a year:** a short line on the resume or in your cover letter helps.
- **More than a year:** address it directly, briefly, and point to what you're bringing back.

The goal is never a long justification. It's to answer the question before it becomes a doubt, so the conversation moves on to your experience.`,
      },
      {
        heading: "Three places to address it",
        body: `**1. On the resume, as a one-line entry.** Put it in the experience section where the gap falls, in the same format as a job:

*Career break — family caregiving | March 2023 – June 2024*
*Cared full-time for a family member; kept up with [field] through [course or certification].*

**2. In the cover letter, in one or two sentences.** Name it, then turn to why you're applying now: "After a year away caring for a family member, I'm returning to operations work and am excited about this role because…"

**3. In the interview, when asked.** Give a short, calm answer and finish on the present. More on that below.

You don't need all three. For many gaps, one is enough.`,
      },
      {
        heading: "Example wording for common reasons",
        body: `Adapt these; keep them short and factual.

- **Caregiving:** "Career break — full-time caregiver for a family member. Now returning to [field] full-time."
- **Health:** "Career break — personal health matter, fully resolved." You don't owe anyone details about your health.
- **Layoff and job search:** "Position eliminated in company-wide restructuring (Jan 2024). Since then: freelance [work] for two clients and [course]."
- **Study or retraining:** "Full-time study — [certificate/degree], [school], completed [month year]."
- **Relocation:** "Relocated from [city] to [city]; resumed job search after the move."
- **Travel or a sabbatical:** "Planned sabbatical — six months of travel. Returned [month year]."
- **Starting a business:** list it as a role: "Founder, [business] | 2022 – 2023", with one or two concrete results, even small ones.

Notice what these don't do: apologize, over-explain, or leave the reader to guess.`,
      },
      {
        heading: "Show what you did during the gap (if anything)",
        body: `If you did something relevant during the gap, it belongs on the resume: freelance or contract work, volunteering, a course or certification, a personal project. These go in their normal sections — experience, education, certifications — with real dates.

If you didn't, that's fine too. Caregiving and recovery are full-time work in their own right. Don't invent activity to fill the space.`,
      },
      {
        heading: "Layout choices that help",
        body: `- **Keep month-and-year dates.** Switching to years only to blur a gap is one of the first things recruiters notice. Our guide to [resume date format](/blog/resume-date-format) covers this.
- **Consider a hybrid format** if the gap is long and your skills are your strongest selling point. A short skills section at the top puts your capabilities first, with the full work history below. See our [hybrid resume template](/hybrid-resume).
- **Lead with a summary that looks forward.** One or two lines on what you're targeting now set the frame for everything below. Our [resume summary examples](/resume-summary-examples) include returning-to-work versions.`,
      },
      {
        heading: "What to say in the interview",
        body: `Keep it to three beats: what happened, one line on how you stayed current (if you did), and why you're ready now.

*"I took a year away to care for my father. During that time I completed the Google Data Analytics certificate to keep my skills fresh. He's doing well now, and I'm ready to get back to analytics full-time — which is why this role caught my eye."*

Then stop. Don't fill the silence with more detail. A confident, brief answer reads far better than a long one.`,
      },
    ],
    faqs: [
      { q: "Should I explain a gap on my resume or in the cover letter?", a: "For a gap under six months, neither is usually needed. For a longer gap, one short line in either place is enough; the cover letter gives you room to connect it to why you're applying now." },
      { q: "Do I have to say why I had a gap?", a: "No. A general description like \"career break — personal matter, resolved\" is acceptable. You don't have to share health or family details." },
      { q: "Will a gap get my resume rejected by an ATS?", a: "An ATS doesn't reject resumes for gaps by itself. What matters is that your dates are formatted consistently so the parser reads them correctly." },
      { q: "Is it better to use years only to hide a gap?", a: "No. Recruiters recognize the tactic, and it can raise more questions than an honest one-line explanation." },
    ],
  },
  {
    slug: "multiple-positions-same-company-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume experience entry showing one company with two stacked job titles, each with its own dates and bullet points.",
    title: "How to List Multiple Positions at the Same Company on a Resume",
    seoTitle: "Multiple Positions at the Same Company on a Resume",
    description:
      "How to show a promotion or several roles at one employer on your resume: the stacked format, when to merge roles, how to write the bullets, and examples you can copy.",
    seoDescription:
      "Show promotions and multiple roles at one company on your resume: the stacked format, dates, bullets, and examples that make your growth obvious.",
    date: "2026-12-15",
    readingTime: 3,
    category: "Resume Tips",
    tags: ["multiple positions same company resume", "promotion on resume", "how to show a promotion on a resume", "resume experience section"],
    author: AUTHOR,
    sections: [
      {
        heading: "Why this matters",
        body: `A promotion is one of the strongest signals a resume can send: someone who knew your work up close decided to give you more responsibility. But if each title is listed as if it were a separate job, the promotion disappears — it looks like you changed employers twice, or the reader has to work it out. The fix is a layout that makes growth obvious at a glance.`,
      },
      {
        heading: "The stacked format (best for most people)",
        body: `Write the company once, with your total time there, then stack each title underneath with its own dates and bullets — most recent first:

**Brightline Logistics** — Chicago, IL | June 2019 – Present

**Operations Manager** | March 2022 – Present
- Run daily operations for a 40-person warehouse team across two shifts
- Cut order-picking errors by redesigning the slotting layout with the team leads

**Operations Supervisor** | June 2019 – February 2022
- Supervised 12 associates on the inbound dock
- Trained 20+ new hires on safety and scanning procedures

Why it works: the company and total tenure read first, the promotion is visible in the stack, and every parser still sees a title, a company and dates for each role.`,
      },
      {
        heading: "When to merge roles into one entry",
        body: `If the titles changed but the work didn't — say "Associate" became "Senior Associate" with the same responsibilities — you can combine them:

**Senior Associate (promoted from Associate, 2021)** | Brightline Logistics | June 2019 – Present

Merge when you'd otherwise repeat the same bullets twice. Keep them separate when each role had genuinely different scope: a new team, a budget, people to manage.`,
      },
      {
        heading: "Writing the bullets: show the step up",
        body: `Each role's bullets should show what changed, not repeat the job description:

- **Older role:** focus on doing the work well — volume, quality, speed.
- **Newer role:** focus on the new scope — people you lead, decisions you own, budgets, cross-team work.

Give the current role the most bullets (three to five), and older roles at the same company two or three. If space is tight, older titles can shrink to the title and dates alone. Our guide on [how to write a resume](/how-to-write-a-resume) has formulas for strong bullets, and the [action verbs list](/resume-action-verbs) helps vary the opening words.`,
      },
      {
        heading: "Special cases",
        body: `- **Lateral moves:** stack them the same way. A move across teams shows range even without a bigger title.
- **Leaving and coming back:** list two separate entries for the same company with their own dates. A return is a good sign — they wanted you back.
- **Contract to full-time:** "Data Analyst (contract, converted to full-time in 2023)" in one entry is clear and short.
- **Several roles over a long tenure:** the stack still works, but trim older titles to one line each so the page isn't dominated by one employer.`,
      },
      {
        heading: "Will an ATS read stacked roles correctly?",
        body: `Generally yes, as long as each title has its own dates and the layout is a single column of plain text. Problems usually come from putting titles and dates in a table, or listing several titles on one line with a single date range. If you want to see exactly what a parser extracts, run your resume through the [free ATS check](/free-ats-check) — it shows each job it found and the dates it attached.`,
      },
    ],
    faqs: [
      { q: "How do I show a promotion on my resume?", a: "List the company once with your total dates, then stack each title underneath with its own dates and bullets, newest first." },
      { q: "Should each position at the same company have its own bullets?", a: "Yes, if the roles had different responsibilities. If the work was essentially the same, merge them into one entry and note the promotion in the title line." },
      { q: "How do I list rejoining a previous employer?", a: "As two separate entries for the same company, each with its own dates, in reverse-chronological order." },
    ],
  },
  {
    slug: "tell-me-about-yourself-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a structured answer to the question 'Tell me about yourself'.",
    title: "How to Answer \"Tell Me About Yourself\" (With Examples)",
    seoTitle: "How to Answer \"Tell Me About Yourself\" + Examples",
    description:
      "A simple present–past–future structure for answering \"tell me about yourself\" in an interview, with example answers for career changers, recent graduates and experienced hires.",
    seoDescription:
      "Answer \"tell me about yourself\" in 60–90 seconds with a present–past–future structure. Example answers for graduates, career changers and experienced candidates.",
    date: "2026-12-17",
    readingTime: 3,
    category: "Interview Prep",
    tags: ["tell me about yourself", "interview questions", "how to answer tell me about yourself", "interview tips", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "What the interviewer actually wants",
        body: `"Tell me about yourself" isn't a request for your life story. It's usually the first question, and the interviewer is listening for three things: can you summarize yourself clearly, does your background fit this role, and do you know why you're here. A good answer is 60 to 90 seconds long and sets up the rest of the interview on your terms.`,
      },
      {
        heading: "The structure: present, past, future",
        body: `1. **Present (15–20 seconds):** what you do now, at the level of the role you're applying for. "I'm a customer success manager at a B2B software company, where I look after 60 mid-market accounts."
2. **Past (30–40 seconds):** one or two experiences that explain how you got here and prove you're good at it — ideally with a concrete result.
3. **Future (15–20 seconds):** why this role, at this company, is the logical next step.

Then stop. Ending on why you want this job hands the interviewer an easy next question.`,
      },
      {
        heading: "Example: experienced candidate",
        body: `*"I'm a customer success manager at Northwind, a B2B analytics company, where I manage about 60 mid-market accounts. Before that I spent three years in support, which is where I learned how much a clear onboarding plan matters — when I moved into success, I rebuilt our onboarding checklist and our first-90-day renewals went up noticeably. I'm looking for a role where onboarding and retention are a bigger focus, and from what I've read about your team's expansion into enterprise accounts, this role is exactly that."*`,
      },
      {
        heading: "Example: recent graduate",
        body: `*"I just finished my degree in marketing at Georgia State. The part I enjoyed most was a semester-long project running social media for a local nonprofit — we grew their Instagram audience and doubled event sign-ups compared with the year before. I also interned at a small agency last summer, mostly writing ad copy and pulling campaign reports. I'm applying here because I want to build on the analytics side of marketing, and your junior role combines content with reporting."*`,
      },
      {
        heading: "Example: career changer",
        body: `*"For the past six years I've been a high school science teacher, and over the last two I've been moving into instructional design — I built our department's online course materials and completed a certificate in learning design. What I loved about teaching was explaining complex ideas simply, and that's the core of this role. I'm applying because your team builds training for technical products, which is exactly where my science background and design work overlap."*`,
      },
      {
        heading: "Mistakes to avoid",
        body: `- **Reciting your resume line by line.** They've read it. Pick the two or three points that matter for this job.
- **Starting with your childhood or hobbies.** Keep it professional unless a personal detail ties directly to the role.
- **Going over two minutes.** Practice out loud and time it.
- **Ending on the past.** Finish with why you want this job, not with your oldest role.
- **Memorizing word for word.** Learn the three beats and the key result; say it naturally.`,
      },
      {
        heading: "How to prepare in 15 minutes",
        body: `Write one sentence for each part — present, past, future. Add one concrete result to the past part. Say it out loud three times, timing it. Then tailor the future part to each company you interview with. If you want to rehearse with feedback, LaunchCV's [interview prep](/features/interview-prep) generates the questions for a specific job and scores your answers. For behavioral questions that come next, the [STAR method](/blog/star-method) is the structure to use.`,
      },
    ],
    faqs: [
      { q: "How long should my answer to \"tell me about yourself\" be?", a: "About 60 to 90 seconds. Under 30 seconds feels thin; over two minutes loses the interviewer." },
      { q: "Should I mention personal information?", a: "Only if it connects to the role. Lead with your professional background; a brief personal detail at the end is fine if it's relevant." },
      { q: "Is \"walk me through your resume\" the same question?", a: "Nearly. Use the same structure, but give a little more of the chronological path in the middle part." },
    ],
  },
  {
    slug: "address-on-resume",
    coverImage: "/images/product/resume-templates.svg",
    coverAlt: "A resume header showing name, city and state, phone, email and LinkedIn, without a full street address.",
    title: "Should You Put Your Address on a Resume?",
    seoTitle: "Should You Put Your Address on a Resume?",
    description:
      "Whether to include your full address, just your city, or nothing at all on your resume — plus what to do for remote jobs, relocation and applications abroad.",
    seoDescription:
      "Most resumes need only city and state, not a full street address. When to include location, how to handle relocation and remote jobs, and header examples.",
    date: "2026-12-17",
    readingTime: 3,
    category: "Resume Tips",
    tags: ["address on resume", "resume header", "resume contact information", "should i put my address on my resume", "relocation resume"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: city and state, not your street address",
        body: `For most applications, put your city and state (or city and country) in the header, and leave out your street address and ZIP code:

**Jordan Lee**
Austin, TX · (512) 555-0147 · jordan.lee@email.com · linkedin.com/in/jordanlee

Employers no longer mail letters to applicants, so a street address does nothing for them. Your city still helps: recruiters filter by location, and some ATS use it to match you to local roles or confirm you're in a hiring region.`,
      },
      {
        heading: "Why leaving the full address out is the norm",
        body: `- **Privacy.** Your resume gets uploaded to job boards and passed between systems and people. There's no reason for your home address to travel with it.
- **Space.** A shorter header leaves more room for experience.
- **No downside.** Employers who need your address — for a background check or payroll — ask for it later in the process.`,
      },
      {
        heading: "When to include more (or less)",
        body: `- **Government jobs and some formal applications** may ask for a full address. Follow the posting's instructions exactly.
- **Remote jobs:** still list your city and state, or write "Remote — based in Denver, CO". Many remote roles are limited to certain states or time zones.
- **Relocating:** show the target city and your plan: "Relocating to Seattle, WA — June 2027". If the posting is local-only, this keeps you in the running.
- **Applying in another country:** add the country, and check local norms — some markets still expect more personal detail in a CV. Our [CV vs. resume](/blog/cv-vs-resume) guide covers the differences.
- **Worried about location bias?** You can leave location off entirely, but some ATS filters may then skip you for location-based roles. City and state is usually the better balance.`,
      },
      {
        heading: "Format the header so ATS can read it",
        body: `Put your contact details in the body of the document, at the top — not in the page header or footer area, which some parsers skip. Keep it on one or two plain lines, with no icons replacing words, and no text boxes. You can check what a parser actually pulls from your header with a [free ATS check](/free-ats-check): it shows whether your name, email, phone and location came through.`,
      },
      {
        heading: "What else belongs in the header",
        body: `- Full name (largest text on the page)
- City and state
- Phone number
- A professional email address
- LinkedIn URL, and a portfolio or GitHub link if relevant to the role

Leave out: date of birth, photo (in the US, UK and Canada), marital status, and full street address. For the rest of the layout, see our [resume format guide](/resume-format).`,
      },
    ],
    faqs: [
      { q: "Do I need to put my full address on my resume?", a: "No. City and state (or city and country) is enough for almost every application. Employers ask for a full address later if they need it." },
      { q: "Should I put my location on a resume for a remote job?", a: "Yes. Many remote roles are limited to certain states, countries or time zones, so list your city and state or write \"Remote — based in [city]\"." },
      { q: "How do I show I'm relocating on my resume?", a: "Write the target city with a date in your header, for example \"Relocating to Seattle, WA — June 2027\"." },
    ],
  },
  {
    slug: "certifications-on-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume certifications section listing certification name, issuing organization and date for each entry.",
    title: "How to List Certifications on a Resume (With Examples)",
    seoTitle: "How to List Certifications on a Resume (+ Examples)",
    description:
      "Where certifications go on a resume, the exact format for each entry, how to list ones in progress or expired, and which certifications are worth including.",
    seoDescription:
      "List certifications on a resume with name, issuer and date. Where the section goes, how to show in-progress or expired certs, and examples by field.",
    date: "2026-12-15",
    readingTime: 3,
    category: "Resume Tips",
    tags: ["certifications on resume", "how to list certifications on a resume", "licenses and certifications", "resume sections", "resume keywords"],
    author: AUTHOR,
    sections: [
      {
        heading: "The format for each certification",
        body: `Each entry needs three things, in this order: the certification's full name, the organization that issued it, and the date you earned it.

**Project Management Professional (PMP)** — Project Management Institute, April 2023

Add an expiry date if it lapses, and a credential ID or link if the field expects one (common in IT and healthcare):

**AWS Certified Solutions Architect – Associate** — Amazon Web Services, Jan 2024 (expires Jan 2027)

Write the full name and the acronym together. Recruiters search for both, and so do ATS keyword filters — "PMP" alone or "Project Management Professional" alone may miss one of them.`,
      },
      {
        heading: "Where to put certifications",
        body: `- **A dedicated section** titled "Certifications" or "Licenses & Certifications", below experience or education. This is the default.
- **Near the top**, right under your summary, when the certification is required for the job — nursing licenses, CPA, CDL, security clearances. Recruiters screen for these first.
- **In your summary**, briefly, when it's a headline credential: "PMP-certified project manager with 8 years in construction."

Avoid tucking an essential license only into a skills list or a sidebar, where it's easy to miss.`,
      },
      {
        heading: "In-progress, expired and lapsed certifications",
        body: `- **In progress:** list it with an expected date: "Certified Information Systems Security Professional (CISSP) — (ISC)², expected March 2027". Only include it if you're genuinely enrolled or scheduled for the exam.
- **Expired:** include it only if the knowledge is still relevant and the field doesn't require current status, and be clear: "CompTIA Network+ (2019–2022)". Never present an expired license as active — employers verify.
- **Renewed:** show the original date or the current validity, whichever the field expects, but don't list it twice.`,
      },
      {
        heading: "Which certifications are worth including",
        body: `Include a certification if it's:

- **Required or preferred in the job posting** — always, and use the posting's exact wording.
- **Recognized in your field** — industry certifications, professional licenses, vendor certifications.
- **Recent and relevant** — a course certificate that taught a skill the job needs.

Leave out: certificates unrelated to the job, very old entry-level ones you've clearly outgrown, and long lists of short online course badges. Five strong entries beat fifteen weak ones. If you have many, keep the most relevant and group the rest under "Additional training".`,
      },
      {
        heading: "Examples by field",
        body: `**Healthcare:** Registered Nurse (RN), Texas Board of Nursing, License #123456 · Basic Life Support (BLS), American Heart Association, exp. Aug 2027

**IT:** Microsoft Certified: Azure Administrator Associate, Microsoft, 2024 · CompTIA Security+, CompTIA, 2023

**Finance:** Certified Public Accountant (CPA), New York State, 2021

**Marketing:** Google Analytics Certification, Google, 2025

**Trades:** OSHA 30-Hour Construction, OSHA, 2024 · Commercial Driver's License (CDL) Class A

For full examples in your field, browse our [resume examples by job](/resume-examples).`,
      },
      {
        heading: "Make sure they're picked up by ATS",
        body: `Use a plain section heading ("Certifications"), one certification per line, no logos or badge images, and the full name plus acronym. Then compare your resume against the job posting: if it asks for a certification you have, the exact phrase should appear on your resume. A [job description match](/features/jd-alignment) or the [free ATS check](/free-ats-check) will show whether it was found.`,
      },
    ],
    faqs: [
      { q: "Where do certifications go on a resume?", a: "Usually in their own \"Certifications\" section below experience or education. Put required licenses near the top, under your summary." },
      { q: "Should I include certifications in progress?", a: "Yes, if you're actively enrolled or scheduled for the exam. Add \"expected\" and a date." },
      { q: "Should I put the certification acronym or the full name?", a: "Both: \"Project Management Professional (PMP)\". Recruiters and ATS search for either form." },
      { q: "Can I list expired certifications?", a: "Only if still relevant and clearly marked with the years it was valid. Never present an expired license as current." },
    ],
  },
  {
    slug: "greatest-weakness-interview-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a structured answer to the question 'What is your greatest weakness?'",
    title: "How to Answer \"What Is Your Greatest Weakness?\" (With Examples)",
    seoTitle: "\"What Is Your Greatest Weakness?\" Best Answers + Examples",
    description:
      "A three-part structure for answering \"what is your greatest weakness\" honestly, which weaknesses work and which to avoid, and example answers for different roles and career stages.",
    seoDescription:
      "How to answer \"what is your greatest weakness\": a real weakness, what you're doing about it, and proof it's improving. Examples and what to avoid.",
    date: "2026-12-16",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["what is your greatest weakness", "weaknesses for job interview", "interview questions", "how to answer weakness question", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: real weakness, real fix, real progress",
        body: `A strong answer to "what is your greatest weakness?" has three parts and takes about 45–60 seconds:

1. **Name a real weakness** — specific, work-related, and not central to the job you're applying for.
2. **Say what you're doing about it** — a concrete habit, tool, course or change in how you work.
3. **Show progress** — one recent example where the fix worked.

The interviewer isn't trying to catch you out. They want to know whether you can look at your own work honestly and improve it without being told. Someone who can do that is easier to manage, and that's what the question is really testing.`,
      },
      {
        heading: "Why \"I'm a perfectionist\" doesn't work",
        body: `Disguised strengths — "I'm a perfectionist", "I work too hard", "I care too much" — are the answers interviewers hear most, and they usually read as either rehearsed or evasive. They also skip the part the interviewer cares about: what you do to improve.

"I have no weaknesses" is worse. It suggests a lack of self-awareness, which is exactly the trait the question is screening for.

If perfectionism genuinely is your issue, make it concrete: "I used to spend too long polishing internal reports that only needed to be accurate, not perfect. Now I ask the requester up front how polished it needs to be." That's a real weakness with a real fix — not a humble-brag.`,
      },
      {
        heading: "Weaknesses that work well",
        body: `Pick something true that you've genuinely worked on. Good categories:

- **Delegation:** taking on too much yourself instead of handing work off.
- **Public speaking or presenting:** fine one-on-one, less confident in front of a group.
- **Saying yes too often:** agreeing to requests and then struggling to prioritize.
- **Detailed feedback:** finding it hard to give critical feedback to peers.
- **A specific tool or skill gap:** advanced Excel, SQL, a design tool — something learnable and not core to the role.
- **Asking for help late:** spending too long stuck before checking with a colleague.
- **Over-preparing:** spending more time on preparation than a task needs.

**Avoid** anything that's a core requirement of the job (a weak spot in accuracy for an accountant, in communication for a sales role), anything about character (honesty, temper, reliability), and personal issues unrelated to work.`,
      },
      {
        heading: "Example answers",
        body: `**Delegation (team lead or manager):**
*"My biggest weakness has been delegating. When I was promoted to team lead, I kept doing the hardest tickets myself because it felt faster, and my team wasn't growing. I started a simple rule: every week I hand one task I'd normally keep to someone on the team, with a short handover. It was slower at first, but within a couple of months two people were handling work I used to do alone, and I had time for planning I'd been putting off."*

**Public speaking (individual contributor):**
*"I'm much more comfortable in small conversations than presenting to a room. I used to avoid volunteering for demos. Last year I joined a local Toastmasters club and asked my manager to let me present our team's monthly update. I'm still not the most natural presenter, but I prepare a one-page outline, I've led the last several updates, and the feedback has been that they're clear and to the point."*

**Skill gap (early career):**
*"My SQL is basic. In my internship I relied on teammates to pull data for my reports, which slowed things down. I've been working through an online SQL course in the evenings and now write my own simple queries for weekly reports. I know I still have a lot to learn on joins and window functions, and it's something I'd keep building on in this role."*`,
      },
      {
        heading: "How to choose and prepare yours",
        body: `- **Start from real feedback.** Look at past performance reviews or ask a former colleague. A weakness someone else noticed is more convincing than one you invented.
- **Check it against the job description.** If the weakness is listed as a key requirement, pick another one.
- **Write the three parts as three sentences.** Weakness, what you're doing, recent proof.
- **Say it out loud and time it.** Under a minute is the target. Don't apologize or over-explain.
- **Prepare a second one.** Some interviewers ask for "three weaknesses" or follow up with "what else?"

For other behavioral questions, use the [STAR method](/blog/star-method) to structure your examples. If you want to rehearse with feedback, LaunchCV's [interview prep](/features/interview-prep) generates likely questions for a specific job, including curveballs like this one, and scores your spoken or written answers.`,
      },
      {
        heading: "Variations of the same question",
        body: `You'll hear the same question in different forms. The structure stays the same:

- **"What's an area you're working to improve?"** — identical; answer with your prepared weakness.
- **"What would your manager say you need to work on?"** — use something a manager actually told you, and what you did next.
- **"Tell me about a time you failed."** — this is a story question. Use STAR, and spend most of the answer on what you learned and changed.
- **"What are your strengths and weaknesses?"** — give one strength with a short example, then your weakness answer.`,
      },
    ],
    faqs: [
      { q: "What is a good weakness to say in an interview?", a: "A real, specific, work-related weakness that isn't central to the job — such as delegating, presenting to large groups, or a learnable tool skill — plus what you're doing to improve it." },
      { q: "Is it OK to say \"I'm a perfectionist\"?", a: "Only if you make it concrete and show how you manage it. Said on its own, it usually sounds rehearsed." },
      { q: "How long should my answer be?", a: "About 45 to 60 seconds: one sentence on the weakness, one or two on what you're doing, and one recent example." },
      { q: "Should I mention a weakness listed in the job description?", a: "No. Pick a weakness that doesn't affect the core requirements of the role." },
    ],
  },
  {
    slug: "volunteer-experience-on-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume with a volunteer experience section listing an organization, role, dates and two achievement bullets.",
    title: "How to Put Volunteer Experience on a Resume (With Examples)",
    seoTitle: "How to Put Volunteer Experience on a Resume + Examples",
    description:
      "Where volunteer work belongs on a resume, how to format it like a job, when it should go in the main experience section, and examples for students, career changers and people returning to work.",
    seoDescription:
      "Where to put volunteer experience on a resume, how to format it, and when it belongs with paid jobs. Examples for students, career changers and returners.",
    date: "2026-12-16",
    readingTime: 4,
    category: "Resume Tips",
    tags: ["volunteer experience on resume", "volunteer work on resume", "how to list volunteer work", "resume sections", "resume with no experience"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: format it like a job",
        body: `List volunteer work the same way you list a paid role: organization, your title, location, dates, and two or three bullets about what you did and achieved.

**Volunteer Tutor** — Eastside Reading Program, Columbus, OH | Sept 2024 – Present
- Tutor four middle-school students weekly in reading comprehension, using lesson plans I adapt to each student's level.
- Trained three new volunteers on the program's tracking spreadsheet.

Where it goes depends on how relevant it is. If it's directly related to the job, it can sit in your main experience section. If it isn't, put it in a separate "Volunteer Experience" section lower on the page.`,
      },
      {
        heading: "Main experience section or separate section?",
        body: `**Put it in your main "Experience" section when:**
- It uses the same skills as the job you're applying for (bookkeeping for a nonprofit when you're applying for accounting roles).
- You have little paid experience and it's your strongest evidence.
- It fills a period when you weren't in paid work, such as a career break.

If you do this, you can rename the section to "Relevant Experience" and add "(Volunteer)" after the title so there's no confusion: **Event Coordinator (Volunteer)**.

**Use a separate "Volunteer Experience" section when:**
- It's unrelated to the role but still shows something useful — leadership, commitment, community ties.
- Your paid experience already fills the page.

A separate section goes after experience and education. If space is tight, one line per role is enough.`,
      },
      {
        heading: "How to write the bullets",
        body: `Volunteer bullets follow the same rules as job bullets: start with an action verb, say what you did, and add a result or scale where you can.

**Weak:** "Helped at food bank events."
**Better:** "Coordinated a team of 12 volunteers for monthly food distribution, managing sign-ups and shift schedules."

**Weak:** "Did social media for a charity."
**Better:** "Ran the Instagram account for an animal rescue, posting adoption profiles three times a week and answering adoption inquiries."

Use real numbers only — hours, people, events, items — and only ones you can explain if asked. If you need wording ideas, our list of [resume action verbs](/resume-action-verbs) groups them by skill.`,
      },
      {
        heading: "Examples by situation",
        body: `**Student or first job:** volunteer work can carry the resume. Put it in the main experience section and focus on responsibility and reliability.

*Volunteer Camp Counselor — YMCA Summer Day Camp | June 2025 – August 2025*
*- Supervised a group of 15 children aged 8–10 and led daily outdoor activities.*

**Career changer:** pick volunteer work that uses the skills of your new field and list it first, under "Relevant Experience".

*Volunteer Grant Writer — Riverside Arts Council | Jan 2025 – Present*
*- Drafted two grant applications, including budgets and outcome reports, with the board treasurer.*

**Returning after a break:** volunteer work during a break shows you stayed active. Put it in the timeline where the gap falls; our guide on [explaining a gap in your resume](/blog/explain-employment-gap-resume) covers how to word the break itself.

*PTA Treasurer (Volunteer) — Lincoln Elementary | Sept 2023 – June 2025*
*- Managed the association's budget and monthly reports to members.*`,
      },
      {
        heading: "What to leave off",
        body: `- **One-off or very old activities** that don't show a relevant skill — a single charity run from ten years ago doesn't need a line.
- **Details that reveal more than you want to share.** Volunteer work for religious or political organizations is legal to include, but it's personal. If it's relevant, you can describe the role more generally ("community organization") — that's your choice.
- **Inflated titles.** Use the title the organization would confirm. "Volunteer" is not a weakness; a title a reference can't back up is.`,
      },
      {
        heading: "Does volunteer experience help with ATS?",
        body: `Applicant tracking systems read volunteer work like any other section, as long as the layout is simple. Use a standard heading ("Volunteer Experience" or "Relevant Experience"), keep it in a single column, and don't put it in a table or text box. The skills and keywords in your volunteer bullets count toward matching the job description just like paid work does. To see how your file is parsed, run it through a [free ATS check](/free-ats-check).`,
      },
    ],
    faqs: [
      { q: "Does volunteer work count as work experience?", a: "Yes, if it's relevant. You can list it in your main experience section and mark the title as \"(Volunteer)\" so it's clear." },
      { q: "Where does volunteer experience go on a resume?", a: "In the main experience section if it's relevant to the job, or in a separate \"Volunteer Experience\" section after experience and education if it isn't." },
      { q: "Should I include volunteer work if I have plenty of paid experience?", a: "Only if it adds something your jobs don't show, such as leadership or a skill the role needs. Otherwise one short line or nothing is fine." },
      { q: "How far back should volunteer experience go?", a: "Generally the same as jobs — the last 10 to 15 years, unless an older role is directly relevant." },
    ],
  },
  {
    slug: "salary-expectations-interview-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "An interview preparation screen with a researched salary range written as a short, confident answer.",
    title: "How to Answer \"What Are Your Salary Expectations?\" (With Examples)",
    seoTitle: "How to Answer \"What Are Your Salary Expectations?\"",
    description:
      "How to research a fair range, when to give a number and when to deflect, and word-for-word answers for interviews, application forms and recruiter screens.",
    seoDescription:
      "How to answer \"What are your salary expectations?\": research a range, example answers, what to write on forms, and mistakes that cost you money.",
    date: "2026-12-17",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["salary expectations", "what are your salary expectations", "salary negotiation", "interview questions", "desired salary"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: give a researched range, then pivot back to the role",
        body: `The safest answer for most candidates is a **range you've researched, anchored slightly above the number you actually want**, followed by a sentence that keeps the door open:

> "Based on what I've seen for similar roles in this area, I'm looking for something in the $72,000 to $80,000 range. That depends on the full package, and I'm open to discussing it once we've both confirmed it's a good fit."

That answer does three things. It shows you've done your homework, it gives the employer a real number so they can check it against their budget, and it signals that salary isn't the only thing you care about. The rest of this guide covers how to pick that range, when to hold back, and what to say in the trickier versions of the question.`,
      },
      {
        heading: "Step 1: Find the real range before anyone asks",
        body: `You can't answer well if you're guessing. Before the first screen, spend twenty minutes on this:

- **Check the job posting.** A growing number of US states and cities require employers to publish a pay range. If the posting has one, your answer should sit inside it — usually in the upper half if you meet every requirement.
- **Look up the role on salary sites** such as the Bureau of Labor Statistics Occupational Outlook Handbook, Glassdoor, Levels.fyi (for tech) or Indeed. Compare several sources; no single one is exact.
- **Adjust for location and level.** A "marketing manager" in a large metro area and in a small town are different markets, and so are a team lead and an individual contributor with the same title.
- **Ask people.** A former colleague or someone in a professional group will often tell you a range if you ask directly and politely.

Write down three numbers: your **walk-away** (the lowest you'd accept), your **target**, and a **stretch** number. Your spoken range usually runs from about your target to your stretch, so a counteroffer still lands above your walk-away.`,
      },
      {
        heading: "Example answers for common situations",
        body: `**Early in a phone screen (you'd rather not commit yet):**

> "I'd like to learn more about the responsibilities before I name a number. Could you share the range budgeted for this role? If it's in line with the market, I'm sure we can find something that works."

This is a fair first move. If they push back and ask again, give your range — refusing twice can read as evasive.

**When the posting already lists a range:**

> "I saw the posted range of $65,000 to $78,000. Given my four years of direct experience with the systems you mentioned, I'd be looking at the upper part of that range."

**When you're changing careers or entering the field:**

> "I know I'm newer to this field, so I've looked at entry-level ranges for this area, which seem to be roughly $48,000 to $55,000. I'd be comfortable in that range, and I'm keen to grow into more."

**When you're currently paid well above or below the market:**

> "I'm targeting $90,000 to $100,000 for this role, based on the scope we've discussed."

Notice that the last answer doesn't mention your current pay at all. Your expectations should be based on the new role, not your old paycheck.`,
      },
      {
        heading: "\"Desired salary\" fields on application forms",
        body: `Online applications often have a required "desired salary" box. A few practical rules:

- **If the field accepts text**, write a range ("$70,000–$80,000") or "Negotiable, based on the full role." Some systems reject anything that isn't a number.
- **If it must be a number**, enter your target, not your walk-away. A number you type is hard to raise later.
- **Don't enter 0 or 999999.** Some applicant tracking systems use the field to filter candidates, and an odd value can knock you out of a search or look careless to the recruiter who reads it.

Make sure the rest of the application is just as deliberate — a resume that matches the job description matters far more than the salary box. You can check how well yours matches with a [free ATS check](/free-ats-check).`,
      },
      {
        heading: "Questions about your current or past salary",
        body: `"What are you making now?" is a different question from "What do you expect?" Several US states and cities restrict employers from asking about salary history, but rules vary by location, so don't assume either way. Wherever you are, you can redirect politely:

> "I'd rather focus on what this role is worth. Based on my research and the scope we've talked about, I'm looking for $X to $Y."

If you do choose to share your current pay — for example, because it's already high and supports your ask — give the total package (base, bonus, benefits) so the number isn't understated.`,
      },
      {
        heading: "Mistakes that cost candidates money",
        body: `- **Naming your walk-away number.** Employers rarely offer above the number you say. Start from your target.
- **A range that's too wide.** "$50,000 to $90,000" tells them nothing and invites the lowest figure. Keep the spread to about 10–15%.
- **Apologizing or hedging.** "I don't know, maybe around 60, if that's okay?" undermines a number you researched. Say it once, calmly, then stop talking.
- **Forgetting the full package.** Bonus, equity, retirement match, remote work and paid time off can be worth a lot. It's reasonable to say your range depends on them.
- **Negotiating before there's an offer.** The salary question in an early interview is a fit check. Real negotiation happens after a written offer, when you have the most leverage.

Salary usually comes up alongside other classic questions. It's worth preparing your answers to [\"Tell me about yourself\"](/blog/tell-me-about-yourself-answer) and [\"What is your greatest weakness?\"](/blog/greatest-weakness-interview-answer) at the same time, so the whole conversation feels practiced rather than scripted.`,
      },
    ],
    faqs: [
      { q: "Should I give a range or a single number for salary expectations?", a: "A range is usually better early on. Keep it narrow (about 10–15% wide) and set the bottom of the range at or near your target, not your minimum." },
      { q: "Is it okay to not answer the salary expectations question?", a: "You can politely ask for the employer's range first. If they ask again, give your researched range; declining repeatedly can stall the process." },
      { q: "What should I put for desired salary on an application?", a: "A range or \"negotiable\" if the field accepts text, otherwise your target number. Avoid placeholder values like 0 or 999999." },
      { q: "Can I change my salary expectations later in the process?", a: "Yes, if the role turns out to be bigger than described — more responsibility, travel or a higher level. Explain what changed when you raise it." },
    ],
  },
  {
    slug: "education-on-resume",
    coverImage: "/images/product/resume-templates.svg",
    coverAlt: "A resume education section listing a degree, school, location and graduation year in a clean single-column layout.",
    title: "How to List Education on a Resume (With Examples)",
    seoTitle: "How to List Education on a Resume (With Examples)",
    description:
      "What to include in your resume education section, where to put it, and examples for degrees in progress, unfinished degrees, high school, GPA, honors and coursework.",
    seoDescription:
      "How to list education on a resume: the format, where the section goes, and examples for in-progress, unfinished and multiple degrees, GPA and honors.",
    date: "2026-12-17",
    readingTime: 5,
    category: "Resume Tips",
    tags: ["education on resume", "how to list education on a resume", "resume education section", "degree on resume", "gpa on resume"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: degree, school, location, year",
        body: `For most people, each entry in the education section needs four things, in this order:

**Bachelor of Science in Accounting**
University of Arizona — Tucson, AZ | 2021

That's it. Write the degree in full (or a standard abbreviation like "B.S." or "MBA"), the school's official name, the city and state, and the year you graduated. Everything else — GPA, honors, coursework, activities — is optional and only belongs if it strengthens your case for this particular job.`,
      },
      {
        heading: "Where the education section goes",
        body: `Placement depends on what your strongest selling point is:

- **Below experience** if you have a few years of relevant work. Recruiters want to see what you've done first; your degree confirms the basics.
- **Above experience** if you're a student, a recent graduate, or your degree is the main qualification for the role (for example, a new nurse, teacher or engineer).
- **Above experience** also works when you've just finished a degree that supports a career change.

Whichever you choose, use a plain heading — "Education" — so applicant tracking systems (ATS) recognize the section. Avoid creative headings like "Academic Journey", and keep the section in the main single column rather than a sidebar. Our [resume format guide](/resume-format) shows how the sections fit together.`,
      },
      {
        heading: "Examples for common situations",
        body: `**Degree in progress:**

**B.A. in Psychology** (Expected May 2027)
Ohio State University — Columbus, OH

"Expected" tells the recruiter and the ATS that the degree isn't finished yet, without making it look incomplete.

**Started but didn't finish:**

**Coursework toward B.S. in Computer Science**
Georgia State University — Atlanta, GA | 2019 – 2021
*Completed 75 credits, including Data Structures and Databases.*

Be accurate. Don't list a degree you didn't earn — degrees are one of the easiest things for employers to verify.

**Multiple degrees:** list them in reverse chronological order, highest or most recent first:

**MBA**, University of Texas at Austin | 2024
**B.S. in Marketing**, Texas A&M University | 2019

**High school only:** include it if it's your highest level of education:

**High School Diploma**
Roosevelt High School — Fresno, CA | 2023

Once you have a college degree, you can usually drop high school entirely. A GED is listed the same way: "GED, State of California, 2022."`,
      },
      {
        heading: "GPA, honors and relevant coursework",
        body: `These extras help early in your career and fade in value after that.

- **GPA:** include it if it's 3.5 or higher and you graduated in the last few years, or if the employer asks for it. Write it as "GPA: 3.7/4.0". Leave it off otherwise — no one penalizes you for not listing it.
- **Honors:** Latin honors and the dean's list fit on one line: "*Magna cum laude; Dean's List, 6 semesters*".
- **Relevant coursework:** useful when you have little work experience. List three to six courses that match the job description, not your entire transcript: "Relevant coursework: Financial Accounting, Auditing, Tax Accounting, Excel Modeling."
- **Thesis or capstone:** one line with the title and, if it fits, a result — especially for research or technical roles.

Keywords in coursework count toward matching the job description, so it's worth checking the posting's wording. A tool like the [job description keyword scanner](/tools/job-description-keyword-scanner) shows which terms the employer repeats.`,
      },
      {
        heading: "Dates, certifications and older degrees",
        body: `- **Dates:** the graduation year is enough. You don't need start dates for a completed degree, and you never need the day. Keep the format consistent with the rest of your resume — see our guide to [resume date format](/blog/resume-date-format).
- **Graduated more than 15 years ago?** You can leave the year off. It's a common, accepted choice for experienced candidates.
- **Certifications and licenses:** if you have several, give them their own section. One or two can sit at the bottom of education under a subheading. We cover the format in [how to list certifications on a resume](/blog/certifications-on-resume).
- **Online courses and bootcamps:** list a bootcamp like a school ("Full-Stack Web Development Certificate, General Assembly, 2024"). Short online courses usually belong under certifications or skills, not education.`,
      },
      {
        heading: "Quick checklist",
        body: `- Degree, school, location and year on every entry.
- Section headed simply "Education", in the main column.
- Placed above experience only if you're a student, recent graduate or the degree is the key qualification.
- GPA only if it's strong and recent.
- Coursework limited to a handful of courses that match the job.
- In-progress degrees marked "Expected [Month Year]".
- Nothing listed that you didn't actually complete.`,
      },
    ],
    faqs: [
      { q: "Should education go before or after experience on a resume?", a: "After experience if you have relevant work history. Before experience if you're a student, a recent graduate, or the degree is the main requirement for the job." },
      { q: "Should I put my GPA on my resume?", a: "Only if it's 3.5 or higher and you graduated recently, or the employer asks for it. Otherwise leave it off." },
      { q: "How do I list a degree I haven't finished yet?", a: "Write the degree and school, then \"Expected\" with the month and year you plan to graduate, for example \"Expected May 2027\"." },
      { q: "Do I need to include high school on my resume?", a: "Only if it's your highest level of education. Once you have a college degree, you can remove it." },
    ],
  },
  {
    slug: "why-should-we-hire-you-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a short, structured answer to the question 'Why should we hire you?'",
    title: "How to Answer \"Why Should We Hire You?\" (With Examples)",
    seoTitle: "\"Why Should We Hire You?\" How to Answer + Examples",
    description:
      "A simple three-part structure for answering \"why should we hire you\", how to tailor it to the job description, example answers for different career stages, and the mistakes that make it fall flat.",
    seoDescription:
      "How to answer \"why should we hire you\": match their top needs, prove it with one example, and close on what you'll do first. Sample answers included.",
    date: "2026-12-18",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["why should we hire you", "why should we hire you answer", "interview questions", "how to answer why should we hire you", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: their needs, your proof, your first win",
        body: `"Why should we hire you?" is an invitation to make your closing argument. A strong answer takes 45–60 seconds and has three parts:

1. **Name the two or three things this role needs most** — taken from the job description and what you've heard in the interview.
2. **Match each one with proof** — a specific result, project or skill, not an adjective.
3. **Finish with what you'd do first** — one concrete way you'd contribute early.

The question isn't asking whether you're a good person or a hard worker. It's asking: of everyone they're talking to, why is *you* the lowest-risk, highest-value choice for *this* job? Answer that, and you've answered the question.`,
      },
      {
        heading: "Find what they actually need before the interview",
        body: `You can't match their needs if you haven't worked out what they are. Spend ten minutes on this before the interview:

- **Read the job description twice.** The first few bullets and anything repeated are usually the priorities. A phrase like "own the reporting process end to end" tells you more than a list of tools.
- **Pick three needs.** For example: "manage a busy calendar for two executives", "keep vendor invoices on schedule", "work with little supervision".
- **Write one piece of evidence for each.** A number, a before-and-after, or a project you can describe in two sentences.
- **Listen during the interview.** If the hiring manager says "our last coordinator struggled with the volume", that's a need. Put it at the front of your answer.

If you want a quick way to pull the priorities out of a posting, paste it into our [job description keyword scanner](/tools/job-description-keyword-scanner) and look at which skills come up most.`,
      },
      {
        heading: "Example answers you can adapt",
        body: `**Experienced candidate (operations coordinator):**

"From what you've described, you need someone who can take over vendor scheduling quickly, keep invoices from slipping, and do it without a lot of hand-holding. That's the core of what I've done for the last four years. At my current company I took over a vendor list of about forty suppliers and set up a shared tracker so every invoice had an owner and a due date — late payments stopped being a weekly fire. I'm comfortable working independently; my manager is in another office, so I'm used to flagging problems early rather than waiting. In the first month here I'd want to map your current vendor process and fix the one or two places where things fall through."

**Recent graduate (marketing assistant):**

"You mentioned the team needs help producing more social content without losing quality. During my final year I ran the social accounts for a student organization — I planned a monthly calendar, wrote and scheduled the posts, and reported what performed best each month so we could do more of it. I also completed an internship where I drafted email newsletters under a senior marketer's review, so I'm used to feedback and quick turnarounds. I'd bring that same habit of planning ahead and checking what works."

**Career changer (teacher moving into corporate training):**

"This role is about designing training people actually finish and use. For eight years I've done exactly that for thirty students at a time: breaking complex topics into short sessions, checking understanding as I go, and adjusting when something doesn't land. I've also built two full courses from scratch, including assessments. What I'm adding now is the corporate side — I've completed an instructional design certificate and built a sample onboarding module, which I'm happy to share."

Notice what each answer does: it names their needs out loud, backs each one with something that happened, and stays under a minute.`,
      },
      {
        heading: "Mistakes that weaken your answer",
        body: `- **Listing adjectives.** "I'm hardworking, passionate and a team player" could describe anyone. Replace each adjective with the example that proves it.
- **Talking about what you want.** "This role would be a great next step for me" answers a different question. Keep the focus on what they get.
- **Comparing yourself to other candidates.** You don't know who else applied. "I'm better than the others" sounds arrogant and unsupported.
- **Repeating your resume.** They've read it. Pick the two or three points that matter most for this role and go deeper on those.
- **Going on too long.** Past about ninety seconds, the message gets lost. Practice out loud and trim.
- **Overpromising.** Don't claim results you can't stand behind, or guarantee outcomes in a role you haven't started. Specific and honest beats impressive and vague.`,
      },
      {
        heading: "How it connects to the rest of the interview",
        body: `"Why should we hire you?" often comes near the end, so it's a chance to tie together what you've already said. If you told a strong story earlier, refer back to it briefly instead of starting fresh: "Like the reporting project I mentioned…".

It also overlaps with two other common questions. Your answer to [\"tell me about yourself\"](/blog/tell-me-about-yourself-answer) sets up your story at the start; this question closes it. And the examples you use here work best when they're structured with the [STAR method](/blog/star-method) — situation, task, action, result — so prepare them once and reuse them.

Make sure your resume tells the same story. If your strongest proof points aren't in your bullet points, a recruiter screening your application won't see them before the interview.`,
      },
      {
        heading: "A quick prep checklist",
        body: `- Three needs pulled from the job description, in your own words.
- One specific example or result for each need.
- One sentence on what you'd focus on first in the role.
- Practiced out loud at least twice, and timed under a minute.
- Adjectives replaced with evidence.
- Nothing claimed that you couldn't explain in detail if asked.`,
      },
    ],
    faqs: [
      { q: "How long should my answer to \"why should we hire you\" be?", a: "Aim for 45 to 60 seconds. That's enough for two or three needs, a piece of proof for each, and one closing line about what you'd do first." },
      { q: "What if I don't have much experience?", a: "Use school projects, internships, volunteer work or part-time jobs as proof. Focus on how quickly you learn and one concrete thing you've already done that matches a need in the job description." },
      { q: "Is it okay to say I'm the best candidate?", a: "It's better not to. You don't know who else applied. Show why you're a strong fit with evidence and let the interviewer draw the conclusion." },
      { q: "Should I memorize my answer?", a: "Memorize the structure and your examples, not the exact words. A word-for-word answer tends to sound rehearsed, and it's harder to adapt to what you heard in the interview." },
    ],
  },
  {
    slug: "hobbies-and-interests-on-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume with a short, one-line Interests section at the bottom listing three specific hobbies.",
    title: "Hobbies and Interests on a Resume: When to Include Them (With Examples)",
    seoTitle: "Hobbies and Interests on a Resume: Examples and Tips",
    description:
      "When hobbies and interests belong on a resume, how to choose and word them, where to put the section, examples by job type, and which interests are better left off.",
    seoDescription:
      "Should you list hobbies on a resume? When interests help, how to write them specifically, where to place them, examples by role, and what to leave off.",
    date: "2026-12-18",
    readingTime: 5,
    category: "Resume Tips",
    tags: ["hobbies and interests on resume", "interests on resume", "hobbies for resume", "resume sections", "resume examples"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: only when they earn the space",
        body: `Hobbies and interests are optional. Include a short Interests section when at least one of these is true:

- **You have little work experience** — a student, recent graduate or first-time job seeker — and an interest shows a relevant skill.
- **An interest connects directly to the job** — coding side projects for a developer role, photography for a marketing role, competitive cooking for a food-service role.
- **The company clearly values culture fit** and mentions team activities, community or specific interests in the posting.

Leave it off when your page is already full of relevant experience. One more line about the job beats one line about your weekend.`,
      },
      {
        heading: "How to write interests that actually help",
        body: `The difference between a filler line and a useful one is specificity. Generic interests tell a recruiter nothing; specific ones start a conversation.

| Generic | Specific |
|---|---|
| Reading | Reading business biographies; run a monthly book club for 8 colleagues |
| Sports | Amateur soccer league, team captain for two seasons |
| Travel | Solo backpacking across South America; planned routes and budget on a spreadsheet |
| Cooking | Bake sourdough weekly; sell at a local farmers market in summer |
| Technology | Build small home-automation projects with a Raspberry Pi |

A few rules:

- **Two to four interests is plenty.** A long list looks like padding.
- **Add a detail that shows effort or skill** — a role, a frequency, a result.
- **Keep it truthful.** Interviewers often ask about hobbies to break the ice. If you list chess, expect a chess question.`,
      },
      {
        heading: "Where to put the section",
        body: `Put Interests at the bottom of the resume, after experience, education, skills and any certifications or volunteer work. It should be the first thing to cut if you need space.

Format it simply:

**Interests:** Trail running (two half-marathons), community garden volunteer, building mechanical keyboards

A single line with a plain heading is enough. Avoid icons, graphics or a sidebar for this section — some applicant tracking systems read sidebars and images unreliably, and decorative icons take space without adding meaning. If you're unsure how your layout reads, run it through a [free ATS check](/free-ats-check).

If an interest involves organizing, leading or serving others in a structured way, it may fit better under volunteer work — see our guide to [volunteer experience on a resume](/blog/volunteer-experience-on-resume).`,
      },
      {
        heading: "Examples by job type",
        body: `- **Software developer:** "Contributor to two open-source command-line tools; weekend game-jam participant."
- **Sales or account management:** "Competitive tennis (club league); organize a monthly networking breakfast."
- **Nursing or healthcare:** "Long-distance cycling; certified in first aid and volunteer at community health fairs."
- **Teaching:** "Youth basketball coach; write and illustrate short stories for children."
- **Marketing or design:** "Street photography — run an Instagram account with a consistent posting schedule; hand lettering."
- **Finance or accounting:** "Personal investing research; chess (play rated games online)."
- **Retail or hospitality:** "Home baking and cake decorating; learning conversational Spanish."

Each example hints at a trait the job values — teamwork, discipline, communication, attention to detail — without stating it. Let the interviewer make the connection.`,
      },
      {
        heading: "Interests to leave off",
        body: `Some interests are fine in life but risky on a resume, because they invite assumptions that have nothing to do with the job:

- **Political or religious activities**, unless the role is directly related.
- **Anything that could read as dangerous or controversial** without context.
- **Passive or vague items** — "watching TV", "hanging out with friends", "music".
- **Interests you can't talk about** for at least a minute in an interview.
- **Personal details** such as age, marital status or health. They don't belong on a US resume at all.

When in doubt, ask: does this make me more memorable for the right reasons? If not, cut it.`,
      },
      {
        heading: "Quick checklist",
        body: `- The section only appears if it adds something your experience doesn't.
- Two to four interests, each with a specific detail.
- Placed last, as one plain line with no icons.
- Nothing you'd be uncomfortable discussing in an interview.
- Your skills section still carries the job-relevant skills — see our list of [skills for a resume](/skills-for-resume).`,
      },
    ],
    faqs: [
      { q: "Should I put hobbies on my resume?", a: "Only if they add something relevant: you have limited experience, the interest connects to the job, or the company emphasizes culture fit. If your page is already full of relevant experience, leave them off." },
      { q: "How many hobbies should I list?", a: "Two to four. Each one should have a specific detail that shows skill, commitment or a result." },
      { q: "Where do interests go on a resume?", a: "At the bottom, after experience, education, skills and volunteer work, as a single plain line." },
      { q: "Do recruiters actually read the interests section?", a: "Some do, and interviewers often use it as an icebreaker. That's why every interest you list should be specific and true." },
    ],
  },
  {
    slug: "why-do-you-want-to-work-here-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a short answer to the question 'Why do you want to work here?' built around one company-specific reason.",
    title: "How to Answer \"Why Do You Want to Work Here?\" (With Examples)",
    seoTitle: "\"Why Do You Want to Work Here?\" Best Answers + Examples",
    description:
      "A three-part formula for answering \"why do you want to work here\", how to research the company in 20 minutes, sample answers for different situations, and the answers that quietly cost you the offer.",
    seoDescription:
      "How to answer \"why do you want to work here\": one company-specific reason, proof from your experience, and what you want to do there. Examples inside.",
    date: "2026-12-27",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["why do you want to work here", "why do you want to work for us", "interview questions", "how to answer why do you want to work here", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: their specifics, your fit, your next step",
        body: `"Why do you want to work here?" is really asking two things: did you pick this company on purpose, and will you still want to be here in a year? A strong answer takes 30–60 seconds and has three parts:

1. **One specific reason about this company** — a product, a customer group, a way of working or a direction it's heading. Something you couldn't say about its competitor.
2. **Why that matters to you, backed by your experience** — the link between what they do and what you've already done.
3. **What you want to do there** — the work you're hoping to take on in this role.

If your answer would work word-for-word at another company, it isn't specific enough yet.`,
      },
      {
        heading: "Research the company in 20 minutes",
        body: `You don't need a deep dossier. You need two or three concrete facts you actually find interesting. Good places to look:

- **The job description.** What problems does the team say it's solving? What does it list first?
- **The company's own site** — product pages, customer stories, the careers page and any engineering, design or company blog.
- **Recent news or announcements** — a launch, a new market, a funding round, a partnership.
- **The product itself**, if you can try it. A sentence like "I signed up and noticed…" is more convincing than any compliment.
- **Your interviewers' public profiles**, to see what their team works on.

Write down what genuinely caught your attention, not what you think they want to hear. The genuine reason is easier to say naturally, and easier to defend when they ask a follow-up.`,
      },
      {
        heading: "Example answers",
        body: `**Experienced candidate (operations manager at a logistics company):**

"I've spent four years running warehouse operations, and the part I enjoy most is fixing the handoff between the floor and the systems. When I read about your move to same-day delivery in mid-size cities, it was exactly that problem at a bigger scale. I led a slotting redesign that cut our pick times noticeably, and I'd like to bring that kind of work to a team that's growing into new regions."

**Career changer (teacher moving into instructional design):**

"I've been building lessons for eight years, and lately the part I've loved most is designing online modules for our district. Your platform is used by companies to onboard new hires, and I like that the goal is the same one I've had in the classroom: people actually being able to do the thing afterward. I'd like to do that full time, with a team that measures whether learning works."

**Recent graduate (junior data analyst):**

"I used your app throughout college to budget, and when I saw this role I read your posts about how the analytics team decides what to build next. My capstone was a churn analysis for a local subscription business, and I want to keep doing that kind of work where the findings change the product, not just a slide deck."

Notice what each answer does: one specific detail about the company, one proof point from the candidate's own experience, and a forward-looking close.`,
      },
      {
        heading: "Answers that hurt you",
        body: `- **Only about what you get.** "The salary and benefits are great" or "it's close to home" may be true, but on their own they suggest you'll leave for a better offer.
- **Pure flattery.** "You're the industry leader" tells them you read the homepage, nothing more.
- **Generic praise for the culture.** Every company says it has a great culture. If culture is your reason, name the specific practice — for example, "teams own their projects end to end" — and why it suits you.
- **Unprepared or unsure.** "Honestly, I'm applying to a lot of places" is an instant red flag.
- **Too long.** If you're still talking after 90 seconds, you've turned a question into a speech.`,
      },
      {
        heading: "Variations of the same question",
        body: `You'll hear this question in different forms. The same structure works for all of them:

- **"Why this role?"** — lean harder on part three: the work itself and how it builds on what you've done.
- **"What do you know about us?"** — lead with your research, then connect it to your fit.
- **"Why are you interested in this industry?"** — give the reason you were drawn to the field, then narrow to this company.
- **"Why are you leaving your current job?"** — keep it forward-looking: what you're moving toward here, not what you're escaping.

For questions that ask you to prove something with a past example, use the [STAR method](/blog/star-method) to keep the story tight.`,
      },
      {
        heading: "Practice it once out loud",
        body: `Write your answer in three short bullet points, not a script, and say it out loud two or three times. You want it to sound prepared, not memorized. Then check it against the job posting: does your proof point match something the role actually asks for? Our [job description keyword scanner](/tools/job-description-keyword-scanner) pulls out the skills a posting emphasizes, which makes it easier to pick the right example.

If you'd like feedback before the real thing, you can rehearse this and other common questions with [AI interview practice](/features/interview-prep).`,
      },
    ],
    faqs: [
      { q: "How long should my answer to \"why do you want to work here\" be?", a: "About 30 to 60 seconds. That's enough for one specific reason, one proof point from your experience and a short close about what you want to do in the role." },
      { q: "Is it okay to mention salary or benefits?", a: "Not as your main reason. You can mention that the overall package matters to you if asked directly, but lead with the work, the product or the team." },
      { q: "What if I don't know much about the company?", a: "Spend 20 minutes on the job description, the company's site and recent news before the interview. One concrete detail you find genuinely interesting is enough to build a strong answer." },
      { q: "Should my answer be different for a phone screen and a final interview?", a: "Keep the same core reason, but go deeper in later rounds. By the final interview you can refer to what you've learned from earlier conversations with the team." },
    ],
  },
  {
    slug: "projects-on-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume with a Projects section listing a project name, tools used, a link and two results-focused bullet points.",
    title: "How to List Projects on a Resume (With Examples)",
    seoTitle: "How to List Projects on a Resume (Examples + Format)",
    description:
      "When to add a projects section, where it goes, the format that works for recruiters and ATS, and examples for students, career changers and experienced professionals.",
    seoDescription:
      "How to put projects on a resume: when to add a Projects section, where it goes, a simple format, and examples for students, career changers and pros.",
    date: "2026-12-27",
    readingTime: 5,
    category: "Resume Tips",
    tags: ["projects on resume", "how to list projects on a resume", "resume projects section", "personal projects resume", "academic projects resume"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: a Projects section with name, role, tools and results",
        body: `Add a **Projects** section when your projects show skills the job asks for that your work history doesn't fully prove yet. List each project like a mini job:

- **Project name** (and a link, if there's something to see)
- **Your role and the tools you used**
- **Dates**, in the same format as the rest of your resume
- **Two or three bullets** that start with an action verb and end with a result

A project that shows you can do the job is worth more than a vague line in your skills list. A project that doesn't connect to the job is just filler.`,
      },
      {
        heading: "When a projects section is worth it",
        body: `Projects earn their space when:

- **You're a student or recent graduate** and coursework, capstones or hackathons are your strongest proof of skill.
- **You're changing careers** and have built things in your new field before getting paid for it.
- **You're in a hands-on field** — software, data, design, marketing, engineering — where a recruiter wants to see what you've made.
- **You have a gap** and used the time to build, learn or freelance on something real.
- **Your job title undersells your work**, such as a large internal project that deserves its own detail.

If you have years of relevant experience and your projects all happened inside those jobs, put them as bullets under the job instead. A separate section is for work that doesn't fit anywhere else.`,
      },
      {
        heading: "Where to put it",
        body: `- **Students and new grads:** after Education, or even before it if the projects are more relevant than your degree.
- **Career changers:** directly after your summary, above unrelated experience, so the recruiter sees your new-field work first.
- **Experienced professionals:** after Experience, kept short — one to three projects at most.

Use a plain heading such as "Projects", "Selected Projects" or "Technical Projects". Applicant tracking systems recognize standard headings; creative ones like "Things I've Built" can be misread. Keep the section in the same single column as the rest of your resume so the parser reads each project in order. If you're unsure where sections should sit overall, our guide to [resume format](/resume-format) covers the common layouts.`,
      },
      {
        heading: "Examples",
        body: `**Student (software engineering):**

**Campus Ride Share App** — Team lead, React Native, Node.js, PostgreSQL | Sep 2026 – Dec 2026
- Led a team of four to build a ride-matching app for students, used by our class and two student clubs during the pilot.
- Designed the matching logic and database schema; reduced average match time by caching nearby drivers.
- Presented the final product to a panel of faculty and local startup founders.

**Career changer (retail manager moving into data analysis):**

**Store Sales Dashboard** — Personal project, SQL, Excel, Tableau | Oct 2026 – Present
- Built a dashboard tracking daily sales, staffing and returns across three locations using exported point-of-sale data.
- Found that weekend staffing didn't match peak hours; my recommended schedule change was adopted by the district manager.

**Experienced professional (marketing):**

**Website Migration** — Project lead | Mar 2026 – Jun 2026
- Coordinated the move of 400+ pages to a new CMS with an agency, IT and three content owners, delivered on schedule.
- Set up redirects and tracking before launch so organic traffic was protected during the switch.

Each bullet names what you did, how you did it and what changed. Use real numbers only where you have them; a specific outcome without a number is better than an invented one.`,
      },
      {
        heading: "Mistakes that weaken the section",
        body: `- **Listing tutorials as projects.** A course follow-along isn't a project unless you extended it into something your own.
- **Only describing the idea.** "An app that helps students find rides" says nothing about your contribution. Say what you built or decided.
- **Hiding your role on team projects.** Be clear about which part was yours.
- **Dead or private links.** Check every link before you apply. If the code is private, describe the work and leave the link off.
- **Too many projects.** Two to four strong ones beat eight thin ones.
- **Tools without context.** Mention the tools inside the bullets, then make sure the key ones also appear in your [skills section](/skills-for-resume) so they're easy to scan.`,
      },
      {
        heading: "Check it before you send it",
        body: `Before applying, compare your project bullets with the job description: the projects that use the posting's tools and solve similar problems should come first. Start each bullet with a strong verb — our list of [resume action verbs](/resume-action-verbs) helps when every line starts with "worked on". Then run your file through a [free ATS check](/free-ats-check) to confirm the Projects section is read as its own section and the dates and tools came through cleanly.`,
      },
    ],
    faqs: [
      { q: "Should I put personal projects on my resume?", a: "Yes, if they show skills the job asks for. Personal projects are especially useful for students, career changers and anyone with a gap. Leave off projects that have no connection to the role." },
      { q: "How many projects should I list?", a: "Two to four is usually right. Pick the ones most relevant to the job and give each two or three specific bullets." },
      { q: "Can I list school projects on a resume?", a: "Yes. Capstones, research and substantial group projects are valid experience for students and recent graduates. Describe your own contribution and the result, not just the assignment." },
      { q: "Should I include links to my projects?", a: "Include a link when there's something worth seeing, such as a live site, a public repository or a portfolio page. Test every link first, and use short, clean URLs." },
    ],
  },
  {
    slug: "questions-to-ask-at-end-of-interview",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview notes listing three questions to ask the interviewer at the end of a job interview, grouped by role, team and next steps.",
    title: "Questions to Ask at the End of an Interview (and Which to Skip)",
    seoTitle: "Questions to Ask at the End of an Interview: 25 Examples",
    description:
      "What to say when the interviewer asks \"Do you have any questions for us?\": how many questions to bring, strong examples about the role, team, manager and next steps, and the questions that can backfire.",
    seoDescription:
      "Smart questions to ask at the end of an interview, grouped by role, team, manager and next steps — plus how many to ask and which questions to avoid.",
    date: "2026-12-28",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["questions to ask at the end of an interview", "questions to ask the interviewer", "do you have any questions for us", "interview questions to ask", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: always ask two or three real questions",
        body: `When the interviewer asks "Do you have any questions for us?", the worst answer is "No, I think you covered everything." Bring a short list and ask **two or three questions** that help you decide whether you want the job. Good ones:

- **Are specific to this role**, not questions you could ask anywhere.
- **Can't be answered by reading the job posting** or the company's website.
- **Show how you think about the work** — what success looks like, what's hard, how the team operates.

Prepare five or six so you still have something left if a few get answered during the conversation.`,
      },
      {
        heading: "Questions about the role",
        body: `These help you understand what you'd actually be doing and how you'll be judged:

- "What would you want me to have accomplished in the first 90 days?"
- "What does a typical week look like in this role?"
- "What's the most challenging part of this job that isn't obvious from the description?"
- "How will success in this role be measured?"
- "Is this a new position, or is someone moving on from it?"
- "What's one problem you're hoping the person you hire will solve?"

The 90-day and "one problem" questions are especially useful: the answer tells you what the hiring manager cares about most, and you can use it in your follow-up.`,
      },
      {
        heading: "Questions about the team and manager",
        body: `You'll spend most of your time with these people, so ask about them directly:

- "Who would I work with most closely day to day?"
- "How does the team decide what to work on next?"
- "How do you prefer to give feedback?"
- "What do people on the team enjoy most about working here?"
- "How has the team changed over the past year?"
- "When someone on the team disagrees with a decision, what usually happens?"

Listen for specifics. "We're like a family" tells you nothing. "We review priorities together every Monday and anyone can push back" tells you a lot.`,
      },
      {
        heading: "Questions about the company and growth",
        body: `Use one of these if you have time, ideally tied to something you researched:

- "I read about [recent launch or change]. How does that affect this team?"
- "What are the company's biggest priorities for the next year?"
- "What does growth look like for someone in this role — new scope, a promotion path, or both?"
- "What do the people who do well here have in common?"
- "What's something you'd like to change about how the company works?"

The first question works best because it proves you did your homework. The same research also helps you answer [why you want to work there](/blog/why-do-you-want-to-work-here-answer).`,
      },
      {
        heading: "Always close with next steps",
        body: `End with a logistics question so you leave knowing what happens next:

- "What are the next steps in the process?"
- "When can I expect to hear back?"
- "Is there anything about my background you'd like me to clarify?"

The last one is a bit bold, but it gives you a chance to address a concern before you leave the room instead of after a rejection. Keep your tone relaxed — you're inviting a question, not demanding a verdict.

Once you know the timeline, send a short note within a day. Our [thank-you email after an interview](/thank-you-email-after-interview) guide has templates you can adapt.`,
      },
      {
        heading: "Questions to skip (or save for later)",
        body: `- **Anything the posting or website already answers.** "So what does the company do?" signals zero preparation.
- **Salary, vacation and benefits in the first round**, unless the interviewer brings them up. Save them for the offer stage or ask the recruiter.
- **"Did I get the job?"** It puts the interviewer on the spot. Ask about next steps instead.
- **Yes-or-no questions.** "Do you like working here?" gets a one-word answer. "What do you enjoy most about working here?" gets a real one.
- **A long list read from your phone.** Two or three thoughtful questions beat eight rushed ones.

If you're interviewing with several people in one day, it's fine to ask each of them the same question — comparing their answers is often revealing.`,
      },
      {
        heading: "Practice the whole interview, not just the end",
        body: `Your questions land better when the rest of the interview went well. Prepare your stories with the [STAR method](/blog/star-method), then rehearse common questions out loud — including the closing — with [AI interview practice](/features/interview-prep).`,
      },
    ],
    faqs: [
      { q: "How many questions should I ask at the end of an interview?", a: "Two or three is the right number for most interviews. Prepare five or six so you still have good options if some get answered during the conversation." },
      { q: "Is it bad to say I have no questions?", a: "Usually, yes. It can come across as low interest or low preparation. If everything really was covered, say so briefly and ask about next steps." },
      { q: "Can I ask about salary at the end of the first interview?", a: "It's safer to wait unless the interviewer raises it. Recruiters often discuss pay ranges earlier, so it's fine to ask the recruiter directly rather than the hiring manager." },
      { q: "Should I write my questions down?", a: "Yes. Bringing a short written list is normal and shows preparation. Just don't read a long list word for word — pick the two or three that fit the conversation." },
    ],
  },
  {
    slug: "where-do-you-see-yourself-in-5-years-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a short answer to 'Where do you see yourself in five years?' built around skills, scope and the role.",
    title: "How to Answer \"Where Do You See Yourself in 5 Years?\" (With Examples)",
    seoTitle: "\"Where Do You See Yourself in 5 Years?\" Answers + Examples",
    description:
      "What interviewers really want to know with \"where do you see yourself in five years\", a simple structure for your answer, examples for different career stages, and the answers to avoid.",
    seoDescription:
      "How to answer \"where do you see yourself in 5 years\": skills you want to build, scope you want to grow into, and how this role fits. Sample answers inside.",
    date: "2026-12-28",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["where do you see yourself in 5 years", "where do you see yourself in five years", "interview questions", "career goals interview answer", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: skills, scope and this role",
        body: `Interviewers don't expect you to predict your future. They ask "Where do you see yourself in five years?" to find out whether you have a direction, whether this job fits it, and whether you're likely to stay. A strong answer takes 30–45 seconds and covers three things:

1. **The skills you want to be known for** in five years.
2. **The kind of scope or responsibility** you'd like to grow into.
3. **How this role is a real step toward that.**

Talk about the work you want to be doing, not a specific job title you expect to be handed.`,
      },
      {
        heading: "What the interviewer is really checking",
        body: `- **Fit:** does the path you describe run through this job, or past it?
- **Commitment:** will you still be engaged after the first year, or is this a stopgap?
- **Self-awareness:** do you know what you're good at and what you want to get better at?
- **Ambition at the right level:** enough drive to grow, without sounding like you want the manager's job by spring.

Keep those four in mind and most of the wording takes care of itself.`,
      },
      {
        heading: "Build your answer in three steps",
        body: `1. **Look at the job description.** Find the skills and responsibilities the role emphasizes. Your five-year goal should grow naturally out of them.
2. **Pick one or two growth areas.** For example: owning larger projects, becoming the go-to person for a technical skill, mentoring others or leading a small team.
3. **Connect it back.** End with a sentence that explains why this role, at this company, is the right next step.

If you aren't sure of the long-term path, that's fine. Say what you want to learn and the kind of problems you want to work on. Honest and specific beats confident and vague.`,
      },
      {
        heading: "Example answers",
        body: `**Early-career marketing coordinator:**

"In five years I'd like to be the person my team trusts to plan and run a full campaign, from the brief to the results report. Right now I'm strongest at content and scheduling, and this role would give me hands-on experience with paid channels and budget tracking. That's the gap I want to close first."

**Mid-level software engineer:**

"I want to be someone who can take a vague product problem and turn it into a well-designed system, and help newer engineers do the same. I've led a couple of features end to end, and what draws me to this role is the chance to own a larger part of the platform. Whether that ends up as a staff-level track or a team lead role, I'd like the growth to come from the size of the problems."

**Career changer moving into project management:**

"In five years I see myself managing complex projects with several teams involved. I spent six years in operations coordinating vendors and schedules, and I'm earning my project management certification now. This role is the bridge — it lets me use what I already do well while learning the formal side of project delivery."

Each answer names a skill, describes a bigger scope, and ties both back to the job on the table.`,
      },
      {
        heading: "Answers to avoid",
        body: `- **"In your job."** It's meant as a joke, but it rarely lands and dodges the question.
- **"I don't know."** Even if you're unsure, you can talk about what you want to learn.
- **A plan that leaves the company.** "Running my own agency" or "going back to school full time" tells them you're temporary.
- **A goal unrelated to the role.** Wanting to move into sales while interviewing for accounting raises questions about why you applied.
- **Only titles and money.** "Senior manager with a bigger salary" says what you want to get, not what you want to do.

If you're applying for a role that's a step back or sideways, address it directly: explain what you're building toward and why this job is the right foundation.`,
      },
      {
        heading: "Rehearse it with your other answers",
        body: `This question pairs naturally with "Tell me about yourself" — one covers where you've been, the other where you're going. Make sure the two stories line up; our guide to answering [tell me about yourself](/blog/tell-me-about-yourself-answer) shows how to structure that one. Then practice both out loud a few times with [AI interview practice](/features/interview-prep) until they sound natural rather than memorized.`,
      },
    ],
    faqs: [
      { q: "How long should my answer be?", a: "About 30 to 45 seconds. Name the skills you want to build, the scope you'd like to grow into and how this role helps you get there." },
      { q: "What if I really don't know where I'll be in five years?", a: "That's common and fine. Talk about the skills you want to develop and the kind of work you'd like to be doing, rather than a specific title." },
      { q: "Is it okay to say I want to be a manager?", a: "Yes, if it fits the role and you frame it around the work, such as leading projects or mentoring others. Avoid sounding as if you're aiming for the interviewer's job." },
      { q: "Should I mention plans like grad school or starting a business?", a: "Only if they fit with the job, such as a part-time certification that supports the role. Plans that take you away from the company make you look like a short-term hire." },
    ],
  },
  {
    slug: "why-are-you-leaving-your-current-job-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "Interview practice screen showing a short, forward-looking answer to 'Why are you leaving your current job?'",
    title: "How to Answer \"Why Are You Leaving Your Current Job?\" (With Examples)",
    seoTitle: "\"Why Are You Leaving Your Current Job?\" Best Answers",
    description:
      "What interviewers want to hear when they ask why you're leaving your job, a simple three-part answer, examples for common reasons, and how to handle layoffs, firings and bad managers.",
    seoDescription:
      "How to answer \"why are you leaving your current job\": a short, honest, forward-looking reason tied to this role. Sample answers for 7 common situations.",
    date: "2026-12-30",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["why are you leaving your current job", "reason for leaving job", "why did you leave your last job", "interview questions", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: honest, brief and forward-looking",
        body: `When an interviewer asks "Why are you leaving your current job?", they want a reason that is true, makes sense, and doesn't suggest you'll leave them for the same reason. A good answer takes 20–30 seconds and has three parts:

1. **The real reason, in neutral words** — one sentence.
2. **What you're looking for next** — the thing your current job can't give you.
3. **Why this role offers it** — the bridge back to the job on the table.

Spend most of your time on parts two and three. The less you dwell on the past, the less there is for the interviewer to dig into.`,
      },
      {
        heading: "What the interviewer is really checking",
        body: `- **Red flags:** were you pushed out, did you clash with everyone, do you leave whenever things get hard?
- **Motivation:** are you running away from something, or moving toward something?
- **Fit:** is what you want actually available here? If you're leaving because you want remote work and this job is fully on-site, they'll notice.
- **Discretion:** will you talk about this company the way you're talking about your current one?

That last point is why criticizing your employer hurts even when the criticism is fair. The interviewer imagines being the next company you describe that way.`,
      },
      {
        heading: "Good reasons, and how to phrase them",
        body: `Most real reasons for leaving fall into a few groups. Each one can be said honestly without sounding negative:

- **Growth has stalled:** "I've learned a lot, but the next level up isn't open for the foreseeable future, and I'm ready for more ownership."
- **You want different work:** "I've found I enjoy the analysis side of my role far more than the reporting side, and I want a job built around it."
- **Company changes:** "After the reorganization, my role shifted toward account management, which isn't where I want to grow."
- **Pay or stability:** "I'm looking for a role that matches the level of responsibility I already carry." Keep money in the background; it's a valid reason but a weak headline.
- **Relocation, schedule or commute:** state it plainly. Practical reasons need no apology.

Whatever you choose, make sure your resume and LinkedIn tell the same story. Inconsistent dates or titles invite more questions than the answer itself.`,
      },
      {
        heading: "Example answers",
        body: `**Marketing specialist looking for more scope:**

"I've been at my company three years and I've gone from running social posts to managing our email program. The team is small, so there isn't room to move into campaign strategy, which is where I want to go next. This role owns the full lifecycle of campaigns, and that's exactly the experience I'm looking for."

**Software engineer after a reorganization:**

"My team was merged into a larger platform group last spring, and my work moved from building product features to maintaining internal tooling. It's useful work, but I want to be closer to customers again. Your team ships directly to users, which is what drew me to this role."

**Laid off:**

"My position was eliminated in a company-wide restructuring along with about a third of the department. I'm proud of what I built there — I led the migration to our new billing system — and I'm now looking for a role where I can do similar work at a larger scale."

**Currently unemployed by choice:**

"I left last year to care for a family member. That's resolved now, and I've spent the last two months refreshing my skills with a data analysis course. I'm ready to get back to full-time work, and this role fits what I did before and what I've been learning."

Notice that none of these blame anyone, and each ends by pointing at the new job.`,
      },
      {
        heading: "Tricky situations: fired, bad manager, short tenure",
        body: `- **You were fired.** Don't lie — reference checks and background checks can surface it. Say it briefly, own your part, and show what changed: "The role wasn't a good match for my strengths, and I wasn't meeting the sales targets. It taught me that I do my best work on the account-management side, which is why I'm focused on roles like this one."
- **A difficult manager or toxic culture.** Describe what you want instead of what was wrong: "I work best in a team with regular feedback and clear priorities" says enough.
- **You've only been there a few months.** Acknowledge it and give a clear reason: "The role turned out to be mostly data entry rather than the analysis described in the posting. I'd rather address that early than stay in the wrong job."
- **Gaps between jobs.** Keep it short and factual. Our guide to [explaining an employment gap](/blog/explain-employment-gap-resume) covers the wording for resumes and interviews.`,
      },
      {
        heading: "Answers to avoid",
        body: `- **"My boss is terrible" or "the company is a mess."** True or not, it makes you the risk.
- **"I'm just looking for more money."** Fine to want, weak to lead with. Save pay for the salary conversation; see our guide to [answering salary expectations](/blog/salary-expectations-interview-answer).
- **"I'm bored."** Reframe it as wanting new challenges and name them.
- **A long story.** The longer the answer, the more it sounds like a grievance.
- **A reason this job shares.** If you're leaving over travel, don't apply for a role with 50% travel and then say so.`,
      },
      {
        heading: "Practice it alongside your other answers",
        body: `This question often follows "Tell me about yourself", so the two answers should line up. Our guide to [tell me about yourself](/blog/tell-me-about-yourself-answer) shows how to frame your story as a path toward this role. Then say both answers out loud a few times with [AI interview practice](/features/interview-prep) until they sound calm and natural rather than rehearsed.`,
      },
    ],
    faqs: [
      { q: "Is it okay to say I'm leaving for more money?", a: "It's a legitimate reason, but don't make it your whole answer. Lead with growth or scope, and mention compensation only if it fits naturally or the interviewer asks." },
      { q: "Should I tell an interviewer I was fired?", a: "Yes, if asked directly. Keep it short, take responsibility for your part, and explain what you learned. Being caught in a lie later is far worse than the firing itself." },
      { q: "How do I explain leaving a job after only a few months?", a: "Give one clear, neutral reason, such as the role being different from what was described, and show that you're choosing your next job more carefully." },
      { q: "What if I haven't decided to leave and I'm just exploring?", a: "Say so honestly: you're happy where you are but this role caught your attention because of a specific opportunity it offers. That's a strong position, not a weak one." },
    ],
  },
  {
    slug: "languages-on-resume",
    coverImage: "/images/product/resume-builder.svg",
    coverAlt: "A resume skills area with a Languages line listing Spanish as native and French as professional working proficiency.",
    title: "How to List Languages on a Resume (Proficiency Levels + Examples)",
    seoTitle: "How to List Languages on a Resume: Levels & Examples",
    description:
      "Where to put language skills on a resume, which proficiency levels to use, how to describe them honestly, and examples for bilingual candidates, students and job postings that require a language.",
    seoDescription:
      "How to list languages on a resume: where they go, which proficiency labels to use (native, fluent, professional, conversational), and examples you can copy.",
    date: "2026-12-30",
    readingTime: 5,
    category: "Resume Tips",
    tags: ["languages on resume", "language skills resume", "language proficiency levels resume", "bilingual resume", "resume skills"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: language name plus an honest level",
        body: `List each language with a clear proficiency level, most fluent first:

**Languages:** Spanish (Native), French (Professional Working Proficiency), German (Conversational)

Put them in your skills section, or in a separate "Languages" section if you speak several or the job requires one. If a language is a requirement in the posting, mention it near the top too, in your summary. Skip English on a US resume unless the job calls for another language alongside it — your resume already shows you can write it.`,
      },
      {
        heading: "Which proficiency levels to use",
        body: `Use words a recruiter understands at a glance. A simple, widely used scale:

- **Native / Bilingual** — you grew up speaking it or use it as easily as your first language.
- **Fluent** — you can work, negotiate and write in it without difficulty.
- **Professional Working Proficiency** — you can handle most work tasks: meetings, emails, documents, with occasional gaps.
- **Conversational** — you can hold everyday conversations but wouldn't run a meeting in it.
- **Basic / Elementary** — simple phrases and reading. Usually worth listing only if the job values it.

If you have a formal result, add it: "French (C1, DELF)" uses the CEFR scale common in Europe, and US government roles often use the ILR scale (0–5). A recognized test score is the strongest proof you can give, so list it under [certifications](/blog/certifications-on-resume) as well.`,
      },
      {
        heading: "Where to put languages on your resume",
        body: `- **In your skills section** when you speak one or two extra languages and they're a nice bonus. One line is enough.
- **In a dedicated Languages section** when you speak three or more, or the role is built around them (interpreter, international sales, customer support for a specific market).
- **In your summary** when the posting asks for a language: "Bilingual (English/Spanish) customer success manager with six years in SaaS."
- **In your experience bullets** when you used the language at work. This is the most convincing place: "Handled 40+ Spanish-language support tickets per week" shows the skill instead of claiming it.

Keep the language list as plain text. Flags, star ratings and progress bars look neat, but applicant tracking systems can't read a graphic, and "4 out of 5 dots" means something different to every reader. Our [skills for resume](/skills-for-resume) guide covers how to lay out the rest of the section.`,
      },
      {
        heading: "Examples for common situations",
        body: `**Bilingual customer service candidate:**

Summary: "Bilingual (English/Spanish) customer support specialist..."
Skills: "Languages: Spanish (Native), Portuguese (Conversational)"
Bullet: "Resolved escalations for Spanish-speaking customers across Latin America, keeping response time under one business day."

**Software engineer with a second language:**

Skills: "Languages: Mandarin Chinese (Fluent)" — one line at the bottom of the skills section. It's a plus, not the headline.

**Student or recent graduate:**

"Languages: Japanese (Intermediate — four semesters of university coursework, semester abroad in Osaka, 2025)". Context helps when you don't have work experience in the language. Our guide to [education on a resume](/blog/education-on-resume) shows where study abroad fits.

**Healthcare or public-facing role:**

"Languages: Vietnamese (Native), Spanish (Professional Working Proficiency); comfortable explaining instructions and paperwork to patients." Be precise here: some employers test language skills or require certification before you can use them in certain duties.`,
      },
      {
        heading: "Be honest about your level",
        body: `Overstating a language is one of the easiest resume claims to check. An interviewer who speaks it may switch languages mid-interview, and some employers run a short test. If your level is somewhere between two labels, pick the lower one and let your examples show the rest.

A practical test: could you do the job's real tasks in that language tomorrow — answer a customer call, write a client email, read a contract? If yes, "Professional Working Proficiency" or higher is fair. If you'd need a dictionary, "Conversational" or "Basic" is the honest choice.`,
      },
      {
        heading: "Make sure the ATS picks it up",
        body: `If a job posting says "Spanish required" or "bilingual preferred", use the same wording somewhere on your resume — "Spanish" and "bilingual" are the keywords a recruiter is likely to search for. Spell out the language name (not just "ES" or a flag icon), and write it the way the posting does: "Mandarin" and "Chinese" may be searched separately, so "Mandarin Chinese" covers both.

Before you apply, run your resume through a [free ATS check](/free-ats-check) to confirm your languages appear in the parsed text and match the posting's keywords.`,
      },
    ],
    faqs: [
      { q: "Should I put English on my resume?", a: "For US jobs, usually not, unless the role involves another language and you want to show you're bilingual. If you're applying abroad or English is your second language, list it with your level." },
      { q: "What's the difference between fluent and native?", a: "Native means it's your first language or you speak it as naturally as one. Fluent means you can work and communicate easily in it, even if you learned it later." },
      { q: "Is it worth listing a language at a basic level?", a: "Only if it's relevant to the job, such as a company with clients in that country. Otherwise it takes space without adding much." },
      { q: "Should I use the CEFR scale (A1–C2) on a US resume?", a: "You can, especially if you have a certificate, but add a plain label too, like \"French (C1 – Fluent)\", since many US recruiters don't know the scale." },
    ],
  },
  {
    slug: "what-are-your-strengths-answer",
    coverImage: "/images/product/interview-prep.svg",
    coverAlt: "An interview prep card showing the question \"What are your greatest strengths?\" with a three-part answer outline: strength, proof, link to the role.",
    title: "How to Answer \"What Are Your Greatest Strengths?\" (With Examples)",
    seoTitle: "\"What Are Your Strengths?\" Interview Answer + Examples",
    description:
      "A simple three-part formula for answering \"What are your greatest strengths?\" in an interview, how to pick the right strength for the job, sample answers for different roles, and the mistakes that make strong candidates sound generic.",
    seoDescription:
      "How to answer \"What are your greatest strengths?\": pick a strength the job needs, prove it with a short story, tie it to the role. Sample answers.",
    date: "2026-12-31",
    readingTime: 5,
    category: "Interview Prep",
    tags: ["what are your strengths", "greatest strength interview answer", "strengths interview question", "interview answers", "interview prep"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: strength, proof, relevance",
        body: `A strong answer has three parts and takes about a minute:

1. **Name one or two strengths** — specific ones, not "hard-working".
2. **Prove it** with a short, real example: what happened, what you did, what changed.
3. **Connect it to this job** — why that strength matters for the role you're interviewing for.

Example: "One of my strengths is turning messy processes into simple ones. At my last company, month-end reporting took the team three days because data came from five spreadsheets. I built one shared template and a checklist, and we got it down to one day. I noticed this role owns reporting for several teams, so I'd expect to use that a lot."

The interviewer isn't really asking you to praise yourself. They want to know whether you understand what you're good at and whether it fits what they need.`,
      },
      {
        heading: "How to choose the right strength",
        body: `Start from the job posting, not from a list of nice-sounding words.

- **Read the posting and underline what keeps coming up** — "fast-paced", "cross-functional", "customer-facing", "detail-oriented". Those are the strengths they're hiring for.
- **Pick the one you can prove best.** A strength you can back with a concrete story beats a more impressive one you can only describe.
- **Prefer specific over general.** "Communication" is vague. "Explaining technical issues to non-technical customers" is a strength the interviewer can picture.
- **Mix types if you name two:** one skill (data analysis, negotiating, writing) and one way of working (staying calm under deadlines, following through without reminders).

If you're stuck, look at your own resume. The bullets you're proudest of usually point to your real strengths — and they're already written as evidence.`,
      },
      {
        heading: "Sample answers for different roles",
        body: `**Customer support specialist:**
"I'm good at calming down frustrated customers. I listen first, repeat the problem back so they know I understood, and give a clear next step with a time frame. In my current job I handle many of our escalated tickets, and my manager started routing the hardest accounts to me. Your posting mentions high-touch support for enterprise clients, so that's where I think I'd add the most."

**Software engineer:**
"My strength is debugging problems other people have given up on. Last year we had an intermittent checkout failure nobody could reproduce. I added logging around each step, found a race condition between two services, and fixed it with a retry and a lock. I like that kind of work, and your team owns a lot of shared infrastructure, which tends to produce those bugs."

**Project coordinator or operations:**
"I'm organized in a way that helps other people, not just me. On my last project I set up one tracker everyone could see, with owners and dates for each task, and a short Friday update. We delivered the office move on schedule, and two other teams copied the tracker afterwards."

**Recent graduate:**
"I learn new tools quickly. For my capstone project our team needed a database none of us had used. I spent the first weekend on tutorials, built a small prototype, and then walked the others through it, which got us moving in the first week. In an entry-level role I expect to be learning a lot of new systems, and that's something I enjoy."`,
      },
      {
        heading: "Mistakes that weaken the answer",
        body: `- **Listing adjectives.** "I'm hard-working, passionate and a team player" gives the interviewer nothing to remember. One strength with a story beats five words.
- **Choosing something unrelated to the job.** Creativity is great, but if the role is about accuracy and compliance, lead with something that serves it.
- **Overclaiming.** "I'm a perfectionist who never makes mistakes" sounds rehearsed and invites a follow-up you can't win.
- **Being too modest.** Saying "I guess I'm okay at..." undersells you. State it plainly and let the example do the bragging.
- **Telling a story without a result.** End with what changed: time saved, a happier client, a problem that stayed fixed. If you have a number you can stand behind, use it; if not, describe the outcome in words.`,
      },
      {
        heading: "Prepare it the same way as your other answers",
        body: `This question often comes as a pair with its opposite, so prepare both together — our guide to [answering \"What is your greatest weakness?\"](/blog/greatest-weakness-interview-answer) uses the same honest, example-based approach. The strength you choose can also anchor your answer to [\"Why should we hire you?\"](/blog/why-should-we-hire-you-answer), so the interviewer hears a consistent story.

For the example itself, a quick STAR outline (situation, task, action, result) keeps it short and clear; see our [STAR method guide](/blog/star-method) if you haven't used it before. Practice saying it out loud two or three times so it sounds natural, not memorized.

Finally, make sure your resume backs up what you say. If your strength is process improvement, at least one bullet should show it. Running your resume through a [free ATS check](/free-ats-check) will also show whether the skills you plan to talk about appear in the text a recruiter sees.`,
      },
    ],
    faqs: [
      { q: "How many strengths should I mention?", a: "One or two. With one, you have time for a proper example; with two, keep each example short. More than that turns into a list nobody remembers." },
      { q: "Can I use a soft skill as my greatest strength?", a: "Yes, as long as it's specific and you can prove it. \"Keeping stakeholders aligned on long projects\" with a real example works far better than \"good communicator\"." },
      { q: "What if the interviewer asks for three strengths?", a: "Give three short ones, each with a one-sentence proof, and offer to expand on any of them. Lead with the one most relevant to the job." },
      { q: "How long should my answer be?", a: "Around a minute, or roughly 120 to 180 words spoken. Long enough for one example, short enough that the interviewer can ask a follow-up." },
    ],
  },
  {
    slug: "freelance-work-on-resume",
    coverImage: "/images/product/resume-templates.svg",
    coverAlt: "A resume experience section listing freelance work as one entry with a business name, date range and client project bullets underneath.",
    title: "How to Put Freelance Work on a Resume (With Examples)",
    seoTitle: "How to Put Freelance Work on a Resume (Examples)",
    description:
      "How to list freelance, contract and self-employed work on a resume: how to title it, group clients, write bullets that show results, handle confidential clients, and present freelance work alongside full-time jobs.",
    seoDescription:
      "How to list freelance work on a resume: one entry with a clear title, dates and client bullets. Examples for freelancers, contractors and side projects.",
    date: "2026-12-31",
    readingTime: 5,
    category: "Resume Tips",
    tags: ["freelance work on resume", "how to list freelance work on resume", "self-employed resume", "contract work resume", "freelancer resume"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: treat it like a job",
        body: `List freelance work in your experience section, in date order with your other roles, as one entry:

**Freelance Graphic Designer** — Self-employed, Remote | Mar 2023 – Present
- Designed brand identities and marketing materials for 12 small-business clients in retail and hospitality.
- Redesigned a bakery chain's menu and signage, used across all four of its locations.
- Manage the full process: proposals, client calls, revisions, invoicing.

A clear job title, a dates line and three to five bullets about real projects. That's what recruiters expect, and it's what applicant tracking systems (ATS) parse most reliably. Freelance work is real experience — present it that way, without apologizing for it.`,
      },
      {
        heading: "How to title the entry",
        body: `Pick the version that's both accurate and easy to recognize:

- **"Freelance [Role]"** — "Freelance Copywriter", "Freelance Web Developer". The most common and the clearest.
- **"[Role], [Your Business Name]"** — if you invoice under a registered business or brand: "UX Designer, Northline Studio". Add "(Freelance)" or "Owner" if the business name alone would confuse readers.
- **"Independent Consultant" or "Contract [Role]"** — for consulting or fixed-term contracts, especially in IT, finance and operations.

Use the role title that matches the jobs you're applying for. If you want a "Content Marketing Manager" job and your freelance work was writing and running content strategy for clients, "Freelance Content Strategist" connects better than "Freelance Writer". Keep it honest: the title should describe what you actually did.`,
      },
      {
        heading: "Group clients instead of listing each one",
        body: `If you've had many small clients, don't give each its own entry — ten two-month "jobs" look like job-hopping and bury your best work. Use one freelance entry and mention clients inside the bullets.

**Option 1: highlight your best clients in bullets**
- Built a booking site for a regional physiotherapy clinic, replacing phone-only scheduling.
- Wrote product descriptions for an online furniture store's catalog launch.

**Option 2: add a short "Selected clients" line** under the title: "Selected clients: a regional bank, two SaaS startups, a nonprofit food bank."

**Give a long engagement its own entry** if one client made up most of your work for a year or more, especially if it's a name recruiters will recognize: "Contract Data Analyst — Acme Logistics (via TechStaff Agency) | Jan 2024 – Dec 2024".`,
      },
      {
        heading: "Write bullets that show results",
        body: `Freelance bullets fail when they read like a service menu ("Logo design, websites, social media"). Write them like any strong resume bullet: an action verb, what you did, and what it led to.

- Weak: "Responsible for website projects."
- Better: "Rebuilt a dental practice's website on WordPress, cutting page load time and adding online appointment requests."

Include the business side too, because it's part of what freelancing proves: finding clients, scoping work, managing deadlines, handling feedback. One bullet such as "Won most new work through referrals from past clients" says a lot about reliability — just make sure it's true. Our list of [resume action verbs](/resume-action-verbs) helps you avoid starting every bullet the same way.

If a client asked you to keep their name private, or you signed an NDA, describe them instead of naming them: "a Fortune 500 retailer", "a Series A fintech startup".`,
      },
      {
        heading: "Freelance alongside a full-time job, or as a gap filler",
        body: `- **Freelancing on the side while employed:** list both with their real dates. Overlapping roles are normal. If the side work is unrelated to the jobs you're targeting, keep it to one or two bullets — or leave it off.
- **Freelancing between jobs:** it belongs on your resume as a regular entry, and it's a far better answer to a gap than a blank space. Our guide to [explaining an employment gap](/blog/explain-employment-gap-resume) covers the wording.
- **Small, one-off projects:** if it was a handful of jobs for friends, a [projects section](/blog/projects-on-resume) may be a more honest fit than an experience entry.

Whichever you choose, link to a portfolio if your field uses one (design, writing, development) — a clean URL in your contact line is enough.`,
      },
      {
        heading: "Make it easy for the ATS to read",
        body: `- Put the freelance entry in the same experience section as your other jobs, in the same format: title, business or "Self-employed", location or "Remote", dates.
- Use "Month YYYY – Present" for ongoing work, not "Ongoing" or "Various".
- Don't put client names in a table or a sidebar; some parsers read those out of order.
- Use the posting's keywords where they honestly describe your work — "Figma", "SEO", "React", "bookkeeping".

When you're done, run your resume through a [free ATS check](/free-ats-check) to make sure the freelance role is parsed as a job with the right title and dates, not lumped into another entry.`,
      },
    ],
    faqs: [
      { q: "Does freelance work count as work experience?", a: "Yes. If you were paid to do work in your field, it's experience. List it in your experience section with dates and results, the same way you would a salaried job." },
      { q: "Should I list every freelance client?", a: "No. Group them under one freelance entry and name or describe only the most relevant ones. A single engagement that lasted a year or more can get its own entry." },
      { q: "What if I can't name my clients?", a: "Describe them by industry and size instead, such as \"a national healthcare provider\" or \"an early-stage e-commerce startup\". This keeps you within any confidentiality agreement while still showing the type of work." },
      { q: "Should I write \"self-employed\" or my business name?", a: "Either is fine. Use your business name if you operate under one, and add \"Freelance\" or \"Owner\" to the title if the name alone doesn't make the arrangement clear." },
    ],
  },
  {
    slug: "how-to-accept-a-job-offer",
    coverImage: "/images/product/cover-letter.svg",
    coverAlt: "A short job offer acceptance email confirming the job title, salary and start date, ready to send to a recruiter.",
    title: "How to Accept a Job Offer by Email (With Examples)",
    seoTitle: "How to Accept a Job Offer by Email (With Examples)",
    description:
      "How to accept a job offer professionally: what to confirm before you say yes, a short acceptance email template, examples for different situations, and what to do between accepting and your first day.",
    seoDescription:
      "How to accept a job offer by email: confirm the terms, thank the employer and restate title, pay and start date. Templates and examples you can copy.",
    date: "2027-01-01",
    readingTime: 5,
    category: "Job Search",
    tags: ["how to accept a job offer", "job offer acceptance email", "accept job offer email", "job offer", "job search"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: thank, confirm, restate the terms",
        body: `A good acceptance email is short and does three things:

1. **Thanks the person** who made the offer.
2. **Says clearly that you accept.** No "I think" or "I'd love to" — write "I'm happy to accept".
3. **Restates the key terms** — job title, salary, start date — so you both have the same version in writing.

Send it to whoever sent you the offer, usually the recruiter or hiring manager, within a day or two of deciding. If you agreed to the offer on a phone call, still send the email the same day: the call is the yes, the email is the record.`,
      },
      {
        heading: "Before you say yes: check these five things",
        body: `Once you accept, negotiating gets much harder. Make sure you've seen and understood:

- **The written offer.** A verbal offer is not enough. Ask for the offer letter or contract before accepting.
- **Pay.** Base salary, how often you're paid, and any bonus or commission terms — including how the bonus is decided.
- **Start date and schedule.** Hours, on-site, hybrid or remote, and which days.
- **Benefits.** Health insurance start date, paid time off, retirement plan. Ask HR for the summary if it isn't in the letter.
- **Conditions.** Many offers depend on a background check, references or proof of work authorization. Know what's still pending.

If anything doesn't match what you discussed, raise it before you accept, not after. If you still want to negotiate pay, our guide to [answering salary expectation questions](/blog/salary-expectations-interview-answer) covers how to anchor a number calmly.`,
      },
      {
        heading: "Job offer acceptance email template",
        body: `**Subject:** Offer acceptance — [Your Name], [Job Title]

Hi [Name],

Thank you for offering me the [Job Title] position at [Company]. I'm happy to formally accept.

As discussed, my starting salary will be [$X] per year and my start date will be [Day, Month Date]. I've signed and attached the offer letter.

Please let me know if you need anything else from me before my first day, such as paperwork or documents. I'm looking forward to joining the team.

Best regards,
[Your Name]
[Phone number]

Keep it to about that length. The acceptance email isn't the place to sell yourself again — they already said yes.`,
      },
      {
        heading: "Examples for common situations",
        body: `**After negotiating the offer:**
"Thank you for working with me on the revised offer. I'm glad to accept the [Job Title] role at the updated base salary of [$X], with a start date of [date]. I appreciate your flexibility."

**When you need a later start date:**
"I'm excited to accept the offer. As we discussed, I need to give my current employer two weeks' notice, so my first available start date is [date]. Please let me know if that works on your side."

**Accepting by replying to the offer email:**
Reply in the same thread so the attached offer stays with your answer. Keep the subject line and add your acceptance at the top.

**When you're still waiting on another offer:**
Don't accept and keep interviewing in secret. If you need time, ask for it honestly: "Could I have until Friday to give you my answer?" Most employers will give you a few days.`,
      },
      {
        heading: "Mistakes to avoid",
        body: `- **Accepting before reading the offer letter.** Terms you didn't check become terms you agreed to.
- **Being vague.** "Sounds great, excited!" can leave the employer unsure whether you've accepted. Use the word "accept".
- **Changing the terms in the acceptance.** If you want something different, negotiate first. An acceptance that adds new conditions is really a counteroffer.
- **Resigning before the offer is final.** Wait until the conditions — background check, references — are cleared, or at least until you have a signed offer.
- **Forgetting the other companies.** Once you've accepted, withdraw from other processes politely. A two-line email is enough and keeps the door open.`,
      },
      {
        heading: "What to do after you accept",
        body: `- **Resign from your current job** professionally, in writing. Our [resignation letter guide](/resignation-letter) has templates for two weeks' notice and other situations.
- **Thank your references** and anyone who referred you, and tell them where you landed.
- **Update your LinkedIn** after your start date, not before — some employers prefer you wait until you've joined.
- **Keep your resume current.** Add the new role while the details of your last job are fresh; you'll thank yourself at your next search.
- **Prepare for day one.** Ask who you'll report to, what time to arrive, and what to bring.`,
      },
    ],
    faqs: [
      { q: "Should I accept a job offer by phone or email?", a: "Either is fine for the first yes, but always follow up in writing. If you accept on a call, send a short email the same day confirming the title, salary and start date." },
      { q: "How quickly should I respond to a job offer?", a: "Acknowledge it within a day, even if you need time to decide. It's normal to ask for a few days to review the written offer before giving your final answer." },
      { q: "Can I back out after accepting a job offer?", a: "It's possible, since most US jobs are at-will, but it damages the relationship and your reputation with that employer. Only accept when you're confident, and if you must withdraw, tell them as early as possible." },
      { q: "Do I need to sign the offer letter if I accepted by email?", a: "If the employer sends an offer letter or contract to sign, sign and return it. Your email shows intent; the signed document is usually what HR needs to complete onboarding." },
    ],
  },
  {
    slug: "how-to-decline-a-job-offer",
    coverImage: "/images/product/cover-letter.svg",
    coverAlt: "A polite email declining a job offer, thanking the hiring manager and leaving the door open for future roles.",
    title: "How to Decline a Job Offer Politely (Email Examples)",
    seoTitle: "How to Decline a Job Offer Politely (Email Examples)",
    description:
      "How to turn down a job offer without burning bridges: when to do it, what to say and leave out, a short decline email template, and examples for accepting another offer, salary gaps and bad fit.",
    seoDescription:
      "How to decline a job offer politely: decide quickly, thank them, give a brief reason and keep the door open. Email templates and examples you can copy.",
    date: "2027-01-01",
    readingTime: 5,
    category: "Job Search",
    tags: ["how to decline a job offer", "decline job offer email", "turn down a job offer", "rejecting a job offer", "job search"],
    author: AUTHOR,
    sections: [
      {
        heading: "The short answer: be quick, grateful and brief",
        body: `To decline a job offer politely:

1. **Tell them as soon as you've decided.** The company may have a second-choice candidate waiting.
2. **Thank them** for the offer and the time they spent interviewing you.
3. **Say no clearly** and give a short reason — or none.
4. **Leave the door open** if you'd consider working there in the future.

Email is the normal way to decline. If you built a close relationship with the hiring manager, or they made the offer by phone, a short call followed by an email is a nice touch — but email alone is perfectly acceptable.`,
      },
      {
        heading: "What to say, and what to leave out",
        body: `You don't owe a detailed explanation. One honest sentence is enough:

- "I've accepted a position that's a closer fit for my career goals."
- "After a lot of thought, I've decided to stay in my current role."
- "The role isn't the right fit for me at this time."

Leave out:

- **Criticism** of the company, the interview process or the team.
- **Comparisons** with the other offer's salary or perks, unless you're still open to a counteroffer (more on that below).
- **Long apologies.** Declining is a normal part of hiring. Recruiters handle it every week.
- **Vague answers** like "I need to think about it more" when you've already decided. It keeps them waiting for nothing.`,
      },
      {
        heading: "Job offer decline email template",
        body: `**Subject:** [Job Title] offer — [Your Name]

Hi [Name],

Thank you very much for offering me the [Job Title] position at [Company], and for the time you and the team spent with me during the interviews.

After careful consideration, I've decided to decline the offer. [One-sentence reason, optional.]

I enjoyed learning about [something specific — the team, a project, the company's direction], and I hope our paths cross again. I'd be glad to stay in touch.

Best regards,
[Your Name]

Five or six sentences is the right length. Mentioning one specific thing you liked shows you meant the thanks.`,
      },
      {
        heading: "Examples for common reasons",
        body: `**You accepted another offer:**
"I've accepted another offer that aligns more closely with where I want to take my career. It was a difficult decision, as I was impressed by your team and the work you're doing."

**The salary didn't work:**
"I've given the offer serious thought, but I'm not able to accept at the proposed salary. I'm grateful for your time and would welcome the chance to reconnect if the budget for the role changes."

Only use this if you'd genuinely accept a higher number — it may invite a revised offer.

**You're staying at your current job:**
"After weighing everything, I've decided to remain in my current role for now. Thank you for understanding."

**The role isn't the right fit:**
"Through the interviews I realized the role is less focused on [area] than I'm looking for. I appreciate how open the team was about the day-to-day work — it helped me make the right decision."`,
      },
      {
        heading: "Declining after you already accepted",
        body: `It happens — a better offer arrives, or your situation changes. It's harder, but you can still do it professionally:

- **Tell them immediately**, ideally by phone first, then in writing. Every day you wait makes it harder for them to fill the role.
- **Apologize once and sincerely**, without a long justification: "I know this causes difficulty for your team, and I'm sorry."
- **Return anything you received** — equipment, signed documents if requested — and cancel any onboarding steps you started.

Expect that this employer may not consider you again. That's the real cost, so avoid accepting an offer you aren't sure about. If you're still waiting on another company, it's better to ask for a few more days before answering.`,
      },
      {
        heading: "Keep the relationship working for you",
        body: `A polite decline often pays off later. Recruiters move between companies and hiring managers remember candidates who handled things well.

- **Connect on LinkedIn** with the hiring manager or recruiter after you decline, with a short note thanking them.
- **Thank your references** and let them know how your search ended.
- **Keep your notes** about the company. If you apply again in a year or two, you'll know who you met and what they cared about.

If you're still job hunting and simply declined a poor fit, use what you learned: tighten your target roles and tailor your resume to them. A [free ATS check](/free-ats-check) shows how well your resume matches the next posting you're aiming for.`,
      },
    ],
    faqs: [
      { q: "Is it rude to decline a job offer by email?", a: "No. Email is the standard way to decline an offer. A phone call first is a kind gesture if you had a close relationship with the hiring manager, but it isn't required." },
      { q: "Do I have to give a reason for declining?", a: "No. A short, honest reason is courteous, but \"I've decided this isn't the right fit for me at this time\" is enough. You don't need to name the other company or share its offer." },
      { q: "How long can I wait before declining?", a: "Decline as soon as you've made your decision. Companies often hold other candidates while waiting for your answer, so a quick no is more considerate than a slow one." },
      { q: "Can I decline an offer and apply to the same company later?", a: "Yes, especially if you declined promptly and politely. Mention your earlier contact when you reapply, and keep the relationship warm in the meantime." },
    ],
  },
];

export { AUTHOR as QUEUE_AUTHOR };
