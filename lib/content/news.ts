/**
 * CMS-ready newsletter archive data seeded from docs/albert-site-inventory.md.
 * Swap the implementation of `getNewsletters` when Payload CMS is connected.
 */

export type NewsletterItem = {
  id: string;
  title: string;
  publishedDate: string;
  term: string;
  fileName: string;
  summary: string;
  fileUrl?: string;
};

export const newsPageMeta = {
  title: "News & Newsletters",
  subtitle:
    "Read the latest school newsletters, key dates, and community updates from Albert Primary School.",
  archiveHeading: "Newsletter archive",
  archiveNote:
    "Archived PDF downloads will be linked directly here once our document library is connected. In the meantime, please contact the school office if you need a copy of a specific newsletter.",
} as const;

const seededNewsletters: readonly NewsletterItem[] = [
  {
    id: "2026-12-04",
    title: "Newsletter — 4th December 2026",
    publishedDate: "4 December 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 4th December 2026.pdf",
    summary: "End-of-term celebrations, festive dates, and school notices.",
  },
  {
    id: "2026-11-20",
    title: "Newsletter — 20th November 2026",
    publishedDate: "20 November 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 20th November 2026.pdf",
    summary: "Autumn term highlights, class news, and upcoming events.",
  },
  {
    id: "2026-11-06",
    title: "Newsletter — 6th November 2026",
    publishedDate: "6 November 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 6th November 2026.pdf",
    summary: "Welcome back after half term, parent reminders, and PTA updates.",
  },
  {
    id: "2026-10-16",
    title: "Newsletter — 16th October 2026",
    publishedDate: "16 October 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 16th October 2026.pdf",
    summary: "Half-term roundup, learning highlights, and safeguarding notes.",
  },
  {
    id: "2026-10-02",
    title: "Newsletter — 2nd October 2026",
    publishedDate: "2 October 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 2nd October 2026.pdf",
    summary: "Autumn activities, attendance reminders, and club information.",
  },
  {
    id: "2026-09-18",
    title: "Newsletter — 18th September 2026",
    publishedDate: "18 September 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 18th September 2026.pdf",
    summary: "Settling into the new school year and key term dates.",
  },
  {
    id: "2026-09-04",
    title: "Newsletter — 4th September 2026",
    publishedDate: "4 September 2026",
    term: "Autumn Term 2026",
    fileName: "Newsletter 4th September 2026.pdf",
    summary: "Welcome back to Albert Primary School for the new academic year.",
  },
  {
    id: "2026-06-30",
    title: "Newsletter — 30th June 2026",
    publishedDate: "30 June 2026",
    term: "Summer Term 2026",
    fileName: "Newsletter 30th June 2026.pdf",
    summary: "Summer term events, transition news, and end-of-year dates.",
  },
  {
    id: "2026-06-17",
    title: "Newsletter — 17th June 2026",
    publishedDate: "17 June 2026",
    term: "Summer Term 2026",
    fileName: "Newsletter 17th June 2026.pdf",
    summary: "Sports, outdoor learning, and community announcements.",
  },
];

export async function getNewsletters(): Promise<readonly NewsletterItem[]> {
  return seededNewsletters;
}
