/**
 * CMS-ready school policies & statutory documents data seeded from
 * docs/albert-site-inventory.md.
 * Swap the implementation of `getPolicyCategories` when Payload CMS is connected.
 */

export type PolicyDocument = {
  id: string;
  title: string;
  fileName: string;
  description: string;
  fileUrl?: string;
};

export type PolicyCategory = {
  id: string;
  heading: string;
  description: string;
  documents: readonly PolicyDocument[];
};

export const policiesPageMeta = {
  title: "Documents & Policies",
  subtitle:
    "Statutory school policies, our prospectus, Estyn inspection report, improvement plans, and parent forms.",
  libraryNote:
    "Direct PDF and document downloads will be enabled once our school media library is connected. If you need a printed or digital copy of any policy today, please contact the school office.",
} as const;

const seededPolicyCategories: readonly PolicyCategory[] = [
  {
    id: "prospectus-reports",
    heading: "Prospectus, Inspection & School Reports",
    description:
      "Key school overview documents, annual reports to parents, and Estyn inspection correspondence.",
    documents: [
      {
        id: "prospectus-2026-2027",
        title: "Prospectus 2026–2027",
        fileName: "Prospectus 2026-2027.pdf",
        description:
          "An introduction to life at Albert Primary School for prospective and current families.",
      },
      {
        id: "annual-report-jan-2026",
        title: "Annual Report to Parents — January 2026",
        fileName: "Annual Report to Parents January 2026.pdf",
        description:
          "Governing body annual report sharing school progress, priorities, and achievements.",
      },
      {
        id: "estyn-interim-2025",
        title: "Estyn Interim Visit Letter (2025)",
        fileName: "ESTYN Interim-visit-letter-Albert-C.P.-School-2025.pdf",
        description:
          "Official Estyn interim visit letter for Albert C.P. School.",
      },
      {
        id: "school-improvement-plan-2025-2026",
        title: "School Improvement Plan 2025–2026",
        fileName: "School Improvement Plan 2025-2026.pdf",
        description:
          "Our strategic priorities for teaching, learning, and pupil wellbeing.",
      },
      {
        id: "pdg-statement-2025-26",
        title: "Pupil Development Grant (PDG) School Statement 2025–26",
        fileName: "APS - Pupil-Development-Grant-School-Statement 2025-26.pdf",
        description:
          "How Albert Primary School allocates Pupil Development Grant funding to support learners.",
      },
    ],
  },
  {
    id: "wellbeing-equality",
    heading: "Behaviour, Equality & Inclusion Policies",
    description:
      "Policies supporting a safe, inclusive, anti-racist, and respectful school community.",
    documents: [
      {
        id: "anti-racism-2026",
        title: "Anti-Racism Policy 2026",
        fileName: "Anti-Racism Policy 2026.pdf",
        description:
          "Our commitment and practical steps towards being a truly anti-racist school.",
      },
      {
        id: "anti-bullying",
        title: "Albert Primary Anti-Bullying Policy",
        fileName: "Albert Primary Anti-bullying Policy.pdf",
        description:
          "How we prevent, identify, and respond to bullying across the school.",
      },
      {
        id: "positive-relationship-2025",
        title: "Albert Positive Relationship Policy 2025",
        fileName: "Albert Positive Relationship Policy 2025.pdf",
        description:
          "Our relational approach to positive behaviour, respect, and emotional support.",
      },
      {
        id: "aln-policy",
        title: "Additional Learning Needs (ALN) Policy",
        fileName: "ALN Policy.pdf",
        description:
          "How we identify and support learners with Additional Learning Needs under the ALNET (Wales) Act.",
      },
      {
        id: "strategic-equality-plan",
        title: "Strategic Equality Plan 2020–2024",
        fileName: "Strategic Equality Plan 2020-2024.pdf",
        description:
          "Equality objectives and accessibility commitments for all members of our community.",
      },
      {
        id: "access-plan",
        title: "School Access Plan",
        fileName: "ACCESS PLAN Albert.pdf",
        description:
          "Arrangements for physical, curriculum, and information accessibility at Albert Primary.",
      },
    ],
  },
  {
    id: "operations-forms",
    heading: "School Operations, Care & Parent Forms",
    description:
      "Day-to-day school policies, retention guidance, and downloadable parent forms.",
    documents: [
      {
        id: "pupil-absence-form",
        title: "Pupil Absence Request Form",
        fileName: "Pupil Absence Request Form.doc",
        description:
          "Form for parents and carers to request planned pupil absence during term time.",
      },
      {
        id: "uniform-policy",
        title: "School Uniform & Appearance Policy",
        fileName: "School Uniform & Appearance Policy.pdf",
        description:
          "Guidance on school uniform expectations, PE kit, and affordable options.",
      },
      {
        id: "charging-remissions",
        title: "Charging and Remissions Policy",
        fileName: "Charging-and-remissions.pdf",
        description:
          "Details on voluntary contributions, school trips, and remissions support.",
      },
      {
        id: "toileting-continence",
        title: "Toileting and Continence Policy",
        fileName: "Toileting and Continence Policy.pdf",
        description:
          "Intimate care and continence support arrangements for young learners.",
      },
      {
        id: "retention-schedule",
        title: "Vale of Glamorgan Schools Retention Schedule",
        fileName: "Vale of Glamorgan Schools Retention Schedule.pdf",
        description:
          "Local authority records management and data retention schedule for schools.",
      },
    ],
  },
];

export async function getPolicyCategories(): Promise<
  readonly PolicyCategory[]
> {
  return seededPolicyCategories;
}
