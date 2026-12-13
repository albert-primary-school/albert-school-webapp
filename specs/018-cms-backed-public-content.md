# Spec 018 — CMS-backed public content (replace static getters over time)

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 4  
**Depends on:** Spec 016 (news/documents collections); Specs 011–012 pages already CMS-ready via `lib/content/*`

## Goal

Point public archive and information pages at Payload as the source of truth, keeping existing page UI and typed getter boundaries in `lib/content/` so routes stay thin and swap-friendly.

## Prerequisites (accounts / env)

- No new accounts. Staff use `/admin` to edit content; R2 hosts PDFs (Spec 016).

## Acceptance criteria

- [ ] Identify CMS-swappable modules already shaped for this (at least):
  - `lib/content/news.ts`
  - `lib/content/policies.ts`
  - `lib/content/termly-sheets.ts`
  - Other `lib/content/*` modules explicitly listed in the implementation PR when ready
- [ ] For each migrated module: keep the **same public TypeScript return shapes** (or version with a short deprecation path); implement fetching via Payload Local API / server-only helpers under `lib/server/` or `lib/content/` without leaking Payload internals into leaf UI.
- [ ] Unpublished / draft CMS entries do not appear on the public site.
- [ ] Missing CMS data fails safely (empty state or documented fallback) — no stack traces or secrets in the UI.
- [ ] Staff can change a news item or document in `/admin` and see it on the public page without a code deploy (cache strategy documented: `revalidate` tag/path or equivalent).
- [ ] Internal nav links from Spec 012 remain valid (no new 404s).
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm build` pass.

## Out of scope

- Redesigning archive page layouts
- Full site page-builder / arbitrary pages CMS (unless a later spec)
- Welsh localization
- Contact form email (Resend) — separate if/when product asks
- Class calendar routes (already Spec 017)

## Notes

- Prefer migrating one content domain per PR if diffs get large (news first, then policies, then termly sheets).
- Do not put privileged Payload credentials into client components.
- Homepage ticker / hero may stay static until a dedicated follow-up; this spec prioritises archive/document surfaces that Spec 012 prepared.
