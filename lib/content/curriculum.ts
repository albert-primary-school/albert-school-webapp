/**
 * Static curriculum content sourced from docs/albert-site-inventory.md.
 */

export const curriculumPage = {
  title: "Curriculum",
  subtitle:
    "How we design and deliver Curriculum for Wales at Albert Primary School.",
  summaryHeading: "School Curriculum Summary",
  summaryParagraphs: [
    "At Albert Primary School, our curriculum is designed around our shared vision: Belonging Together, Growing Together, Succeeding Together. We nurture inquisitive, creative and independent learners who feel safe to explore ideas, make mistakes and thrive.",
    "Our curriculum summary outlines the ongoing developments and future direction of learning at Albert Primary, aligned with the Curriculum for Wales framework and the four purposes for every learner.",
  ],
  consultationHeading: "Parent & Carer Consultation",
  consultationBody:
    "Our curriculum has been shaped in partnership with our school community. Over 100 parents and carers attended our Curriculum Consultation meetings to share their views, priorities and aspirations for children at Albert Primary School.",
  documentsHeading: "Curriculum Guides & Information",
  documents: [
    {
      id: "curriculum-guide",
      title: "Curriculum Guide for Parents & Carers",
      fileName: "Curriculum Guide for Parents & Carers.pdf",
      description:
        "An overview of what and how children learn at Albert Primary School under the Curriculum for Wales.",
      href: "/policies",
      cta: "View in Documents",
    },
    {
      id: "rse-info",
      title: "RSE Information for Parents",
      fileName: "RSE Information for Parents.pdf",
      description:
        "Information for parents and carers about Relationships and Sexuality Education (RSE) in our curriculum.",
      href: "/policies",
      cta: "View in Documents",
    },
  ],
} as const;
