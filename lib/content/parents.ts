/**
 * Static parent information, ParentPay, and school intervention content
 * sourced from docs/albert-site-inventory.md.
 */

export const parentsHubPage = {
  title: "Information for Parents",
  subtitle:
    "Key links, wellbeing support agencies, admissions guidance, reading resources and community groups for Albert Primary families.",
  subpagesHeading: "Parent Sections",
  subpages: [
    {
      id: "termly-sheets",
      title: "Parent Termly Information Sheets",
      description:
        "Class information sheets for Nursery through Year 6 covering termly topics, PE days and routines.",
      href: "/parent-termly-information-sheets",
      cta: "View termly sheets",
    },
    {
      id: "parentpay",
      title: "ParentPay",
      description:
        "Pay online for school dinners, educational trips and music fees, and view your account balance.",
      href: "/parentpay",
      cta: "ParentPay info",
    },
    {
      id: "interventions",
      title: "School Intervention Links",
      description:
        "Support programmes and learning intervention resources used across the school.",
      href: "/school-intervention-links",
      cta: "View intervention links",
    },
  ],
  schoolResourcesHeading: "School Meals, Reading & Family Support",
  schoolResources: [
    {
      id: "big-fresh-menu",
      title: "Big Fresh New Menu 2025",
      description: "School lunch menus provided by Big Fresh Catering Company.",
      detail: "Big Fresh New Menu 2025.pdf",
    },
    {
      id: "rse-parents",
      title: "RSE Information for Parents",
      description:
        "Guidance on Relationships and Sexuality Education at Albert Primary.",
      detail: "RSE Information for Parents.pdf",
    },
    {
      id: "benefits-support",
      title: "Benefits Support",
      description:
        "Information on financial support, free school meals and family entitlements.",
      detail: "Benefits Support.pdf",
    },
    {
      id: "reading-at-albert",
      title: "Reading at Albert & Accelerated Reading",
      description:
        "How we support reading fluency, comprehension and a lifelong love of books through Accelerated Reading.",
      detail: "Reading at Albert / Accelerated Reading",
    },
    {
      id: "child-employment",
      title: "Factsheet — Permitted Hours for Child Employment",
      description:
        "Local authority guidance on permitted hours and rules for child employment.",
      detail: "Local authority factsheet",
    },
    {
      id: "sept-newsletter",
      title: "Parent Information Newsletter",
      description:
        "Helpful parent links and community updates (Sept 19 Newsletter ENG with links.pdf).",
      detail: "Archive reference",
    },
  ],
  wellbeingHeading: "Wellbeing & Support Agencies",
  wellbeingAgencies: [
    {
      id: "camhs",
      title: "Cardiff & Vale Emotional and Mental Health Service",
      description:
        "Emotional wellbeing and mental health information and support for children and young people in Cardiff and the Vale.",
      href: "https://www.emotionalwellbeingservice.org.uk/",
    },
    {
      id: "coping-with-stress",
      title: "Helping Children Cope with Stress",
      description:
        "Practical guidance for parents and carers supporting children through worry or stressful periods.",
      href: "https://www.mentalhealth.org.uk/",
    },
    {
      id: "resilience-project",
      title: "Resilience Project Resources",
      description:
        "Joint wellbeing resources from Cardiff and Vale UHB, the Mental Health Foundation and Welsh Government.",
      href: "https://www.mentalhealth.org.uk/explore-mental-health/publications",
    },
    {
      id: "child-bereavement-uk",
      title: "Child Bereavement UK",
      description:
        "Support and information for families and schools when a child is grieving or facing bereavement.",
      href: "https://www.childbereavementuk.org/",
    },
    {
      id: "asd-info-wales",
      title: "ASD Info Wales",
      description:
        "National information, advice and resources for parents and carers of autistic children in Wales.",
      href: "https://autismwales.org/",
    },
    {
      id: "admissions",
      title: "Vale of Glamorgan School Admissions",
      description:
        "School admissions are managed by the Vale of Glamorgan Council. Visit their portal for applications and catchment guidance.",
      href: "https://www.valeofglamorgan.gov.uk/en/living/schools/admissions/School-Admissions.aspx",
    },
    {
      id: "cavms",
      title: "Cardiff & Vale Music Service (CAVMS)",
      description:
        "Instrumental tuition, ensembles and musical opportunities across Cardiff and the Vale of Glamorgan.",
      href: "https://www.cardiffandvalemusic.co.uk/",
    },
  ],
  soapHeading: "SOAP — Supporters of Albert Primary (PTA)",
  soap: {
    description:
      "SOAP is our friendly Parent Teacher Association, raising funds and running community events throughout the school year to enrich life at Albert Primary.",
    email: "albertrdsoap@gmail.com",
    emailHref: "mailto:albertrdsoap@gmail.com",
    website: "https://albertrdsoap.wix.com/soap",
    twitterHandle: "@albertrdsoap",
    twitterHref: "https://twitter.com/albertrdsoap",
  },
} as const;

export const parentPayPage = {
  title: "ParentPay",
  subtitle:
    "Convenient, secure online payments for school dinners, trips and music fees.",
  overviewHeading: "Using ParentPay at Albert Primary",
  overviewParagraphs: [
    "Albert Primary School uses ParentPay so parents and carers can make secure online payments for school dinners, educational visits, residential trips and music fees.",
    "Through your ParentPay account you can check your current balance, view payment history and receive important payment messages from the school office.",
  ],
  gettingStartedHeading: "How to log in",
  gettingStartedSteps: [
    "New families receive a school-issued ParentPay activation letter with unique login credentials from the school office.",
    "Visit the ParentPay website and sign in with your username and password.",
    "If you have misplaced your activation details or need help linking siblings, please contact the school office during term-time office hours.",
  ],
  portalHref: "https://www.parentpay.com/",
  portalLabel: "Go to ParentPay",
} as const;

export const interventionLinksPage = {
  title: "School Intervention Links",
  subtitle:
    "Support programmes and home-learning intervention links recommended by Albert Primary School.",
  intro:
    "We use a range of targeted literacy, numeracy and wellbeing interventions to support pupils at every stage of their learning journey. If your child is taking part in a school intervention, their class teacher or our ALNCo can share login details and guidance.",
  resources: [
    {
      id: "accelerated-reader",
      title: "Reading at Albert & Accelerated Reading",
      description:
        "Supporting regular reading practice, comprehension quizzes and book choices matched to each pupil's reading level.",
      href: "/information-for-parents",
      external: false,
      cta: "Parent Info reading section",
    },
    {
      id: "aln-support",
      title: "Additional Learning Needs (ALN) Support",
      description:
        "Information about the ALNET (Wales) Act, Individual Development Plans and how we work with families.",
      href: "/aln",
      external: false,
      cta: "Visit ALN page",
    },
    {
      id: "wellbeing-support",
      title: "Emotional Wellbeing & Resilience",
      description:
        "Links to Cardiff & Vale Emotional and Mental Health Service, Resilience Project resources and family support agencies.",
      href: "/information-for-parents#wellbeing",
      external: false,
      cta: "View wellbeing agencies",
    },
  ],
} as const;
