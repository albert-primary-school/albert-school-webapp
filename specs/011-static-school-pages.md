# Spec 011 — Static core school pages

**Status:** done  
**Owner:** collaborator

## Goal

Build the shared subpage layout (`PageShell`) and implement the static core school pages sourced from `docs/albert-site-inventory.md`, ensuring consistent visual styling with the agreed Albert Primary School design system (Spec 008) and clean navigation from both the header and footer.

## Acceptance criteria

- [x] `components/layout/PageShell.tsx` composes `SiteHeader`, a branded page header banner (breadcrumb, title, optional subtitle), `<main>`, and `SiteFooter`.
- [x] Static content modules created in `lib/content/` sourced from `docs/albert-site-inventory.md`:
  - `lib/content/curriculum.ts`
  - `lib/content/parents.ts`
  - `lib/content/aln.ts`
  - `lib/content/contact.ts`
  - `lib/content/pupil-council.ts`
- [x] Static core routes implemented as Server Components using `PageShell` and Panda CSS design-system primitives:
  - `/curriculum-2022` — School Curriculum Summary, parent consultation note (100+ parents/carers), Curriculum Guide & RSE document links
  - `/information-for-parents` — Parent hub with subpage links (Termly Information Sheets, ParentPay, School Intervention Links), wellbeing agencies, admissions, reading, SOAP PTA, CAVMS, menu & benefits resources
  - `/parentpay` — ParentPay online payments overview (dinner money, trips, music fees) and external portal CTA
  - `/school-intervention-links` — Intervention and support resource links
  - `/aln` — ALNET (Wales) Act / ALN Code explanation, ALNCo Mrs M Lewis contact, The Index, Vale of Glamorgan resources, guidance documents
  - `/contact` — School address, phone, email, office hours, call recording notice, and static enquiry note (no form backend until a dedicated spec)
  - `/pupil-council` — Pupil voice and UNCRC Article 31 ("right to relax and play")
- [x] `lib/content/home.ts`, `components/layout/SiteHeader.tsx`, and `components/layout/SiteFooter.tsx` link cleanly to all core routes including Parent Info subpages and Pupil Council.
- [x] `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.

## Out of scope

- Contact form submission backend, rate limiting, or bot protection (requires a dedicated spec)
- CMS-backed News, Documents/Policies, and Parent Termly Information Sheets pages (Spec 012)
- Hosting uploaded school PDF files (placeholder document references until CMS/media storage is connected)
