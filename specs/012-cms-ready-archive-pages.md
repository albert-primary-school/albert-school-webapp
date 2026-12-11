# Spec 012 — CMS-ready archive pages (News, Policies & Termly Sheets)

**Status:** done  
**Owner:** collaborator

## Goal

Implement the three archive/document-heavy school pages (`/news-info`, `/policies`, and `/parent-termly-information-sheets`) using typed, CMS-swappable data getters in `lib/content/` seeded from `docs/albert-site-inventory.md`, so Payload CMS can later replace the data source without modifying page UI components.

## Acceptance criteria

- [x] CMS-swappable content modules created in `lib/content/` with typed interfaces and `async` getter functions:
  - `lib/content/news.ts` — `getNewsletters()` returning archived newsletters from June–December 2026
  - `lib/content/policies.ts` — `getPolicyCategories()` returning statutory policies, prospectus, Estyn letter, and school forms grouped by category
  - `lib/content/termly-sheets.ts` — `getTermlySheetGroups()` returning Autumn Term parent information sheets for Nursery through Year 6
- [x] Archive routes implemented as Server Components using `PageShell` and Panda CSS design-system primitives:
  - `/news-info` — Newsletter archive list with publication dates and filename references
  - `/policies` — Grouped school policies, statutory documents, Estyn interim visit letter, prospectus, and forms
  - `/parent-termly-information-sheets` — Year-group information sheets (Nursery through Year 6) with `Home / Parent Info` breadcrumb hierarchy
- [x] Every internal link in `SiteHeader`, `CoetyFloatingShowcase`, `Updates`, `QuickLinks`, and `SiteFooter` resolves to an existing route without 404s.
- [x] `pnpm panda`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.

## Out of scope

- Connecting Payload CMS or external object storage for PDF file hosting (will swap the getter implementations in a dedicated CMS spec)
- Search, filtering, or pagination UI (to be added when live CMS volume warrants it)
