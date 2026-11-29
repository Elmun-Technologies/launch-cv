/**
 * Content for the /thank-you-email-after-interview pillar guide: the note sent
 * within 24 hours of an interview. Replaces the blog post of the same slug
 * (301 in next.config.ts) — the guide format with copyable templates ranks
 * better on this site than blog posts do. The check-in sent after a week of
 * silence lives in /follow-up-email-after-applying.
 * Plain advice, no statistics. All example details are [bracketed] placeholders.
 */

import type { GuideSection } from "@/components/site/seo/guide-page";
import type { FaqItem } from "@/lib/faq-ld";
import type { LetterContent } from "@/components/site/seo/letter-sheet";

export const THANKYOU_PUBLISHED = "2026-11-07";
export const THANKYOU_UPDATED = "2026-11-29";

/** The old blog URL this guide replaces; redirected in next.config.ts and kept out of blog lists. */
export const THANKYOU_OLD_BLOG_SLUG = "thank-you-email-after-interview";

export const THANKYOU_QUICK = [
  "Send it within 24 hours of the interview — same evening or next morning",
  "One note per interviewer you spoke with, each a little different",
  "Keep it under 150 words: thanks, one specific detail, why you're still interested",
  "Use it to add the answer you wish you'd given, in one or two sentences",
  "Email is the default; a mailed letter is an optional extra, not a replacement",
  "No reply to a thank-you note is normal — it isn't a signal either way",
];

export const THANKYOU_TIMING: string[][] = [
  ["Interview ended in the morning or early afternoon", "The same evening", "Give yourself an hour or two to think, then write it while the details are fresh."],
  ["Interview ended late in the day", "Next morning, around 9–10 a.m.", "It lands with the day's mail instead of competing with someone's commute."],
  ["Panel, or several interviews in one day", "Within 24 hours of meeting each person", "Separate notes to each person, or one to the group if you were interviewed together on one thread."],
  ["Phone screen with a recruiter", "Same day", "A short, two- or three-sentence note is plenty at this stage."],
  ["Final round", "Within 24 hours", "Decisions can be quick at this point, so don't wait for the weekend."],
];

export const THANKYOU_DOS: string[] = [
  "Mention one specific thing from the conversation",
  "Tie your interest to something you learned in the interview",
  "Answer a question better than you did in the room, briefly",
  "Get every name and title right — check the calendar invite",
  "Reply on the interview-scheduling thread if you don't have a direct address",
];

export const THANKYOU_DONTS: string[] = [
  "Don't paste your resume back at them in paragraph form",
  "Don't send the identical note to everyone on a panel",
  "Don't ask about salary or push for a decision date",
  "Don't open with \"thank you for taking time out of your busy schedule\"",
  "Don't send a second message within a few days if there's no reply",
];

export const THANKYOU_SUBJECTS: string[] = [
  "Thank you — [Job Title] interview",
  "Great speaking with you today, [Name]",
  "Thank you for your time on [Day] — [Your Name]",
  "Following up on our conversation about [specific topic]",
  "Thank you — [Job Title] second interview",
];

const ME = "[Your Name]";

function email(subject: string, greeting: string, paragraphs: string[], signoff = "Best regards,"): LetterContent {
  return { name: ME, contact: "", recipient: [], subject, greeting, paragraphs, signoff };
}

export type ThankYouTemplate = { id: string; title: string; note: string; letter: LetterContent };

export const THANKYOU_TEMPLATES: ThankYouTemplate[] = [
  {
    id: "standard",
    title: "Standard thank-you email (one interviewer)",
    note: "For a one-on-one interview at any stage. Swap in one real detail from the conversation and one from your own experience.",
    letter: email("Thank you — [Job Title] interview", "Hi [Interviewer's Name],", [
      "Thank you for taking the time to talk with me today about the [Job Title] role. I enjoyed hearing how the team is approaching [specific challenge they described], especially [one concrete detail they mentioned].",
      "It's close to what I worked on at [Current or Last Company], where I [one-sentence result, e.g. cut onboarding drop-off from 34% to 19% by redesigning the first-week flow]. I'd be glad to bring that experience to [Company Name].",
      "Thanks again — I'm looking forward to the next step, and happy to send [a work sample / references] if that would help.",
    ]),
  },
  {
    id: "panel",
    title: "Thank-you email after a panel interview",
    note: "If several people interviewed you together on one email thread, one note to the group works. If you have separate addresses, send each person a slightly different version.",
    letter: email("Thank you — today's [Job Title] interview", "Hi [Name 1], [Name 2] and [Name 3],", [
      "Thank you for the conversation today. Hearing three perspectives on [specific topic, e.g. how the platform and growth teams share on-call] gave me a much clearer picture of the role.",
      "[Name 2], your point about [detail they raised] is something I've dealt with directly — at [Company], I [one concrete sentence]. [Name 3], I wanted to add to my answer on [question]: [one sentence].",
      "I left even more interested in joining the team. Please let me know if there's anything else I can send while you make your decision.",
    ]),
  },
  {
    id: "second-round",
    title: "Thank-you email after a second or final interview",
    note: "By the later rounds you've met senior people and gone into specifics. Use the note to close any open question from the conversation.",
    letter: email("Thank you — [Job Title] final interview", "Hi [Name],", [
      "Thank you for meeting with me today and for walking through [case study or scenario discussed]. It was useful to see how you'd want someone in this role to handle [specific situation].",
      "On your question about [specific scenario], I'd add one thing I didn't say clearly in the room: [one- or two-sentence answer tied to a real example].",
      "Having now met the team, I'm confident this is the role I want, and I'd be excited to start contributing to [specific goal or project]. Thank you again for your time.",
    ]),
  },
  {
    id: "phone-screen",
    title: "Thank-you email after a phone screen",
    note: "Short and quick. A recruiter screen doesn't need a detailed note — confirm your interest and make the next step easy.",
    letter: email("Thank you for the call — [Job Title]", "Hi [Recruiter's Name],", [
      "Thanks for the call today and for explaining the [Job Title] role and the interview process. Everything I heard made me more interested, particularly [one detail, e.g. the focus on building the analytics function from scratch].",
      "I'm available for next steps [your availability, e.g. any afternoon next week] and happy to share anything else you need in the meantime.",
    ], "Thanks,"),
  },
  {
    id: "video",
    title: "Thank-you email after a video interview",
    note: "Same rules as in person. If there was a technical hiccup, don't dwell on it — a single light line is enough, or leave it out.",
    letter: email("Thank you — [Job Title] video interview", "Hi [Interviewer's Name],", [
      "Thank you for speaking with me over video today about the [Job Title] position. I appreciated the detail you shared about [specific project or team priority].",
      "Our conversation about [topic] made me think about how I [relevant experience, e.g. set up the reporting process for a remote team across three time zones] — I'd welcome the chance to do the same at [Company Name].",
      "Thank you again, and I look forward to hearing about next steps.",
    ]),
  },
  {
    id: "short",
    title: "Short thank-you email (three sentences)",
    note: "When you're writing to someone you met briefly, or sending several notes after a long interview day.",
    letter: email("Thank you, [Name]", "Hi [Name],", [
      "Thank you for meeting with me today about the [Job Title] role — I especially enjoyed our conversation about [specific topic]. It confirmed that this is a team I'd love to join. I look forward to hearing from you.",
    ]),
  },
  {
    id: "formal-letter",
    title: "Formal thank-you letter after an interview",
    note: "For conservative industries (law, government, some finance roles) or when you want to send a mailed letter as well as an email. Keep the same short structure.",
    letter: {
      name: ME,
      contact: "[City, State] · [Phone] · [Email]",
      date: "[Date]",
      recipient: ["[Interviewer's Name]", "[Title]", "[Company Name]", "[Street Address]", "[City, State ZIP]"],
      greeting: "Dear [Mr./Ms. Last Name],",
      paragraphs: [
        "Thank you for the opportunity to interview for the [Job Title] position on [Date]. I appreciated learning about [specific priority or project discussed] and the team's approach to [topic].",
        "Our conversation reinforced my interest in the role. My experience [one-sentence relevant result] fits the work you described, and I would welcome the chance to contribute to [Company Name].",
        "Thank you again for your time and consideration. I look forward to hearing from you.",
      ],
      signoff: "Sincerely,",
    },
  },
];

export const THANKYOU_SECTIONS: GuideSection[] = [
  {
    id: "should-you",
    title: "Should you send a thank-you email after an interview?",
    body: [
      "Yes — after every interview, at every stage, to each person you spoke with. It takes ten minutes and it's one of the few pieces of post-interview follow-up that interviewers genuinely expect.",
      "Think of it as unfinished business rather than etiquette. An interview has gaps: an answer you phrased badly, a strong example you never got to. The thank-you email is your one natural chance to close them.",
    ],
  },
  {
    id: "timing",
    title: "When to send it",
    body: ["Within 24 hours. Same evening or next morning both work — it depends on when the interview ended, not on a fixed rule."],
    figure: "timing",
  },
  {
    id: "what-to-include",
    title: "What to include",
    body: [
      "A good thank-you email does three things in well under 150 words:",
      "- **One specific detail from the conversation.** A problem they described, a project you'd inherit, something the interviewer said about their own work. \"It was great meeting you\" tells them nothing new.\n- **Interest tied to what you learned.** \"After hearing how the team is approaching the Q2 migration, I'm even more interested\" lands better than \"I'm very excited about this opportunity.\"\n- **A better answer, if you need one.** If they pushed on a gap — a skill, a tool, a stretch in experience — address it in a sentence or two. Interviewers often raise a concern out loud because they hope you'll answer it.",
    ],
  },
  {
    id: "subject-lines",
    title: "Subject lines that work",
    body: [
      "Keep it plain and specific, so it's easy to find later. Any of these work:",
      THANKYOU_SUBJECTS.map((s) => `- ${s}`).join("\n"),
    ],
  },
  ...THANKYOU_TEMPLATES.map((t) => ({ id: t.id, title: t.title, body: [t.note], figure: t.id })),
  {
    id: "mistakes",
    title: "Do's and don'ts",
    body: [],
    figure: "etiquette",
  },
  {
    id: "no-reply",
    title: "What if they don't reply?",
    body: [
      "Most interviewers don't answer thank-you notes, and that isn't a sign either way. Don't send a second message a few days later.",
      "If the timeline they gave you passes with no news, wait about a week, then send one short check-in — see our [follow-up email templates](/follow-up-email-after-applying) for that stage.",
    ],
  },
];

export const THANKYOU_FAQS: FaqItem[] = [
  { q: "How soon should I send a thank-you email after an interview?", a: "Within 24 hours. Send it the same evening if the interview was in the morning or early afternoon, or the next morning if it ended late in the day." },
  { q: "Is a thank-you email still necessary?", a: "Yes. It's expected at every stage, and it's your one natural chance to add something you didn't say well in the interview." },
  { q: "Should I send a thank-you email or a handwritten note?", a: "Email first, because it arrives before a decision is made. A mailed or handwritten note can be a nice extra in conservative industries, but it shouldn't replace the email." },
  { q: "Do I send a thank-you to every interviewer?", a: "Yes, to each person you spoke with. Make each note a little different — panel members often compare notes." },
  { q: "How long should a thank-you email be?", a: "Under 150 words, or three short paragraphs. If it takes longer than about 30 seconds to read, cut it down." },
  { q: "Can I send a thank-you email after a phone screen?", a: "Yes. Keep it to two or three sentences: thanks, one detail that interested you, and your availability for the next step." },
  { q: "What if I forgot to send a thank-you email?", a: "Send it anyway, even a couple of days late. Skip the apology beyond a brief \"I wanted to follow up on our conversation\" and keep it short." },
];

export const THANKYOU_READING: string[] = ["how-to-prepare-for-a-job-interview-with-ai"];
