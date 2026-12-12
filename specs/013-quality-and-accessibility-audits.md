# Spec 013 — Quality, Accessibility, and Performance Audits

- **Status:** `done`
- **Owner:** Engineering

## Goal

Provide automated, repeatable checks for responsive layout integrity, visual/design-token consistency, WCAG 2.1 AA accessibility compliance, and Lighthouse scores across all routes—runnable locally and enforced in GitHub Actions CI.

## Baseline Remediation (shipped with this spec)

- Darkened `--color-brand` / `--color-nav-1` from `#148A3C` to `#128038`, and `--color-nav-2` from `#3A9F00` to `#2A7800`, so white text meets WCAG 2.1 AA contrast.
- Nav pills on orange/amber (`nav3`/`nav4`) use ink foreground instead of white.
- Hero carousel dots and utility-bar social icons meet a 24px+ touch target.
- Replaced generic “Read More” CTAs with descriptive link text.
- `CardTitle` accepts `as="h2" | "h3"` so pages without a section `h2` (e.g. Contact) keep a valid heading order.

## Audited Routes

All 12 App Router pages are centrally listed in `e2e/routes.ts`:

- `/`
- `/aln`
- `/contact`
- `/curriculum-2022`
- `/design-system`
- `/information-for-parents`
- `/news-info`
- `/parent-termly-information-sheets`
- `/parentpay`
- `/policies`
- `/pupil-council`
- `/school-intervention-links`

## Pillars & Acceptance Criteria

### 1. Responsive Overflow & Wrapping (`e2e/responsive.spec.ts`)

- Tests every route across breakpoints matching `panda.config.ts`: `320px`, `375px`, `640px`, `768px`, `1024px`, `1280px`, `1440px`.
- Asserts zero horizontal document overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- Flags visible elements whose bounding box extends past `window.innerWidth + 1` (excluding intentional horizontal scroll containers).
- Flags headings or buttons with unintended text clipping (`scrollWidth > clientWidth` when `overflow` is hidden without `text-overflow: ellipsis`).

### 2. Visual & Design-Token Consistency (`e2e/consistency.spec.ts` + `scripts/audit-tokens.mjs`)

- **Runtime computed-style audit (`e2e/consistency.spec.ts`)**:
  - Verifies `.btn` recipe buttons across all routes use allowed recipe font sizes (`14px` / `0.875rem`, `16px` / `1rem`, `18px` / `1.125rem`) and minimum height (`>= 40px`).
  - Verifies `h1`–`h4` headings use the design-system font families and flags unexpected heading font-size drift across pages.
- **Static token audit (`scripts/audit-tokens.mjs`)**:
  - Scans `app/` and `components/` for raw hex colors or inline `style={{ ... }}` overrides that bypass Panda CSS tokens, printing a report to guide cleanup.

### 3. Accessibility Compliance (`e2e/a11y.spec.ts`)

- Runs `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) on every route at mobile (`375px`) and desktop (`1280px`) viewports.
- Fails on any `critical` or `serious` violation and prints rule ID, impact, failing CSS selector, and remediation URL.

### 4. Lighthouse CI (`.lighthouserc.cjs`)

- Runs `@lhci/cli` against `pnpm start` for key routes (`/`, `/contact`, `/curriculum-2022`, `/information-for-parents`, `/design-system`).
- Enforces minimum category scores:
  - Accessibility: `>= 0.95` (error)
  - Best Practices: `>= 0.95` (error)
  - SEO: `>= 0.95` (error)
  - Performance: `>= 0.85` (warn)

## Scripts & CI

- `pnpm audit:responsive` — Playwright responsive overflow checks
- `pnpm audit:consistency` — Playwright computed-style consistency checks
- `pnpm audit:tokens` — Static Panda token audit
- `pnpm audit:a11y` — Playwright + axe-core WCAG 2.1 AA checks
- `pnpm audit:lighthouse` — Lighthouse CI run
- `pnpm audit:all` — Full audit suite
- GitHub Actions (`audit` job in `.github/workflows/ci.yml`) runs after `check`, installs Chromium, builds the app, runs Playwright audits and Lighthouse CI, and uploads reports on failure.

## Out of Scope

- Pixel-diff visual regression snapshots (can be added later if needed).
- Third-party RUM or analytics.
