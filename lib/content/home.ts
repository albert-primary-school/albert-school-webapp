/**
 * Static homepage copy sourced from docs/albert-site-inventory.md
 * (OLD albertprimary.co.uk archive, captured 2026-12-08).
 */

export const school = {
  name: "Albert Primary School",
  shortName: "Albert Primary",
  addressLines: ["Albert Road", "Penarth", "CF64 1BX"],
  phone: "02920 707682",
  phoneHref: "tel:02920707682",
  email: "office@albertprimary.co.uk",
  emailHref: "mailto:office@albertprimary.co.uk",
  instagramHandle: "@albertprimaryschool",
  instagramHref: "https://www.instagram.com/albertprimaryschool/",
  officeHoursNote:
    "Calls may be recorded for monitoring and quality purposes. Email is monitored during term time / office hours.",
};

export type TickerItem = {
  id: string;
  text: string;
  href?: string;
};

export const tickerItems: readonly TickerItem[] = [
  {
    id: "newsletter-dec-2026",
    text: "Latest Newsletter — 4th December 2026 now available",
    href: "/news-info",
  },
  {
    id: "parentpay",
    text: "ParentPay: pay for school dinners, trips and music fees online",
    href: "/parentpay",
  },
  {
    id: "welcome-motto",
    text: "Welcome to Albert Primary School — Belonging Together, Growing Together, Succeeding Together",
    href: "/information-for-parents",
  },
  {
    id: "termly-sheets",
    text: "Autumn term parent information sheets available for Nursery to Year 6",
    href: "/parent-termly-information-sheets",
  },
];

export type SocialLink = {
  id: "facebook" | "twitter" | "instagram";
  label: string;
  href: string;
  external?: boolean;
};

export const socialLinks: readonly SocialLink[] = [
  {
    id: "facebook",
    label: "Albert Primary School on Facebook",
    href: "#",
  },
  {
    id: "twitter",
    label: "Albert Primary School on X (Twitter)",
    href: "#",
  },
  {
    id: "instagram",
    label: `Albert Primary School on Instagram (${school.instagramHandle})`,
    href: school.instagramHref,
    external: true,
  },
];

export const strapline = {
  en: "Belonging Together, Growing Together, Succeeding Together",
  cy: "Perthyn Gyda'n Gilydd, Tyfu Gyda'n Gilydd, Llwyddo Gyda'n Gilydd",
  cue: "be here, be you, belong!",
};

export const mission = {
  headline: strapline.en,
  lead: "At Albert Primary we value everyone's uniqueness, embrace their qualities and support them to be the best version of themselves. We aim to promote a sense of belonging, where everyone is included, respected, feels safe to make mistakes; a vision that allows us to thrive and grow.",
  body: "All stakeholders were involved in creating our school mission statement: to create a sense of belonging where everyone is respected, feels safe and ready to learn, allowing us to thrive and grow as inquisitive, creative, independent learners.",
  ctaLabel: "Parent information",
  ctaHref: "/information-for-parents",
};

export const informationBoard = {
  title: "Information Board",
  summary:
    "Albert Primary School is committed to becoming a truly anti-racist school for the benefit of every member of the school community.",
  commitmentTitle: "Our commitment",
  commitment: [
    "Racism must be fought by everyone. By committing to being an anti-racist school we commit to addressing all forms of systemic inequalities, disadvantage and discrimination. We recognise that racism can be subtle and unconscious.",
    "To truly tackle racism, we must scrutinise our environment, listen to others, recognise our privilege and commit to genuine change. We commit to approaching our journey with humility, respect and action.",
    "Albert is dedicated to providing an education and a community that supports the flourishing of people from every ethnic background.",
  ],
};

export const safety = {
  title: "Stay safe online",
  socialHeading: "Are you aware of the social media accounts your child uses?",
  parentInfoHint:
    "Please check our Parent Info page for more helpful information from other support agencies.",
  rightToBeSafe: "You have the RIGHT TO BE SAFE.",
  rightToBeSafeHref: "#", // placeholder until PDF is hosted
  ceopHeading:
    "Are you worried about online abuse or the way someone has been communicating with you online?",
  ceopBody: "Make a report to one of CEOP's Child Protection Advisors",
  ceopHref: "https://www.ceop.police.uk/safety-centre/",
};

export const updates = [
  {
    id: "newsletter",
    title: "Latest newsletter",
    body: "Newsletter — 4th December 2026",
    href: "/news-info",
    cta: "View newsletters",
  },
  {
    id: "parentpay",
    title: "ParentPay",
    body: "Pay for dinners, trips and music fees online.",
    href: "/parentpay",
    cta: "ParentPay info",
  },
  {
    id: "soap",
    title: "SOAP (PTA)",
    body: "Supporters of Albert Primary — events, community and fundraising.",
    href: "https://albertrdsoap.wix.com/soap",
    cta: "Visit SOAP",
    external: true,
  },
] as const;

export const navItems = [
  { label: "Home", href: "/", colorToken: "nav1" as const },
  {
    label: "Curriculum",
    href: "/curriculum-2022",
    colorToken: "nav1" as const,
  },
  {
    label: "Parent Info",
    href: "/information-for-parents",
    colorToken: "nav2" as const,
  },
  { label: "Classes", href: "/classes", colorToken: "nav3" as const },
  { label: "Calendar", href: "/calendar", colorToken: "nav4" as const },
  { label: "ALN", href: "/aln", colorToken: "nav5" as const },
  { label: "Contact", href: "/contact", colorToken: "nav6" as const },
];

export const footerLinks = [
  { label: "Curriculum", href: "/curriculum-2022" },
  { label: "Parent Info", href: "/information-for-parents" },
  { label: "Classes", href: "/classes" },
  { label: "Calendar", href: "/calendar" },
  {
    label: "Termly Information Sheets",
    href: "/parent-termly-information-sheets",
  },
  { label: "ParentPay", href: "/parentpay" },
  { label: "School Intervention Links", href: "/school-intervention-links" },
  { label: "News", href: "/news-info" },
  { label: "Documents & Policies", href: "/policies" },
  { label: "ALN", href: "/aln" },
  { label: "Pupil Council", href: "/pupil-council" },
  { label: "Contact", href: "/contact" },
] as const;

export const quickLinks = [
  {
    label: "Curriculum",
    href: "/curriculum-2022",
    colorToken: "nav1" as const,
  },
  {
    label: "Parent Info",
    href: "/information-for-parents",
    colorToken: "nav2" as const,
  },
  { label: "Documents", href: "/policies", colorToken: "nav4" as const },
  { label: "ALN", href: "/aln", colorToken: "nav5" as const },
  { label: "Contact", href: "/contact", colorToken: "nav6" as const },
];
