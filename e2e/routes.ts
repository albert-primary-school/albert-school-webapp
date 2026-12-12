/**
 * Single source of truth for all audited App Router routes.
 * Keep in sync with `app/**\/page.tsx`.
 */
export const AUDITED_ROUTES = [
  "/",
  "/aln",
  "/contact",
  "/curriculum-2022",
  "/design-system",
  "/information-for-parents",
  "/news-info",
  "/parent-termly-information-sheets",
  "/parentpay",
  "/policies",
  "/pupil-council",
  "/school-intervention-links",
] as const;

/**
 * Viewports aligned with `panda.config.ts` breakpoints plus narrow mobile (320px/375px).
 */
export const AUDIT_VIEWPORTS = [
  { name: "xs-320", width: 320, height: 640 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "sm-640", width: 640, height: 800 },
  { name: "md-768", width: 768, height: 1024 },
  { name: "lg-1024", width: 1024, height: 768 },
  { name: "xl-1280", width: 1280, height: 800 },
  { name: "2xl-1440", width: 1440, height: 900 },
] as const;
