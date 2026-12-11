/**
 * CMS-ready parent termly information sheets seeded from
 * docs/albert-site-inventory.md.
 * Swap the implementation of `getTermlySheetGroups` when Payload CMS is connected.
 */

export type TermlySheet = {
  id: string;
  yearGroup: string;
  termLabel: string;
  fileName: string;
  summary: string;
  fileUrl?: string;
};

export type TermlySheetGroup = {
  id: string;
  heading: string;
  description: string;
  sheets: readonly TermlySheet[];
};

export const termlySheetsPageMeta = {
  title: "Parent Termly Information Sheets",
  subtitle:
    "Termly class overviews, curriculum themes, PE days, and key dates for every year group from Nursery to Year 6.",
  libraryNote:
    "Direct PDF downloads will be available here once our school media library is connected. Please contact your child's class teacher or the school office if you need a copy.",
} as const;

const seededTermlySheetGroups: readonly TermlySheetGroup[] = [
  {
    id: "autumn-2026",
    heading: "Autumn Term 2026",
    description:
      "Class information sheets for the current autumn term across Nursery, Reception, and Years 1 to 6.",
    sheets: [
      {
        id: "nursery-autumn-2026",
        yearGroup: "Nursery",
        termLabel: "Autumn Term",
        fileName: "Nursery Autumn Term Information Sheet.pdf",
        summary:
          "Early years routines, settling-in guidance, and autumn learning themes.",
      },
      {
        id: "reception-autumn-2026",
        yearGroup: "Reception",
        termLabel: "Autumn Term",
        fileName: "Reception Autumn Term Information Sheet.pdf",
        summary:
          "Foundation learning topics, reading at home, and outdoor play kit.",
      },
      {
        id: "year-1-autumn-2026",
        yearGroup: "Year 1",
        termLabel: "Autumn Term",
        fileName: "Year 1 Autumn Term Information Sheet.pdf",
        summary:
          "Autumn topics, phonics and reading routines, and weekly PE information.",
      },
      {
        id: "year-2-autumn-2026",
        yearGroup: "Year 2",
        termLabel: "Autumn Term",
        fileName: "Year 2 Autumn Term Information Sheet.pdf",
        summary:
          "Class focus areas, home learning expectations, and termly key dates.",
      },
      {
        id: "year-3-autumn-2026",
        yearGroup: "Year 3",
        termLabel: "Autumn Term",
        fileName: "Year 3 Autumn Term Information Sheet.pdf",
        summary: "Curriculum inquiry themes, Accelerated Reader, and PE days.",
      },
      {
        id: "year-4-autumn-2026",
        yearGroup: "Year 4",
        termLabel: "Autumn Term",
        fileName: "Year 4 Autumn Term Information Sheet.pdf",
        summary:
          "Autumn term learning overview, swimming/PE notes, and class reminders.",
      },
      {
        id: "year-5-autumn-2026",
        yearGroup: "Year 5",
        termLabel: "Autumn Term",
        fileName: "Year 5 Autumn Term Information Sheet.pdf",
        summary:
          "Project topics, literacy and numeracy focus, and upcoming visits.",
      },
      {
        id: "year-6-autumn-2026",
        yearGroup: "Year 6",
        termLabel: "Autumn Term",
        fileName: "Year 6 Autumn Term Information Sheet.pdf",
        summary:
          "Upper school learning priorities, leadership roles, and transition dates.",
      },
    ],
  },
];

export async function getTermlySheetGroups(): Promise<
  readonly TermlySheetGroup[]
> {
  return seededTermlySheetGroups;
}
