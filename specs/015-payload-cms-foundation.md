# Spec 015 — Payload CMS foundation (embedded `/admin`)

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 1  
**Depends on:** Spec 014 (DB smoke test passing)

## Goal

Embed Payload CMS v3 in this Next.js App Router app so staff can sign in at `/admin`, with Postgres on Neon, English-only content, and staff roles — without yet modeling school collections or public CMS pages.

## Prerequisites (accounts / env)

- Neon + `DATABASE_URL` / `DATABASE_URL_POOLED` working (Spec 014).
- Generate `PAYLOAD_SECRET` locally (no third-party account); store in `.env.local` and Vercel; document the **name** in `.env.example`.
- **No new SaaS accounts required** for this phase. Vercel already hosts the app.

## Acceptance criteria

- [ ] Payload v3 is embedded in the **existing** repo layout (App Router at repo root — **not** a parallel `src/` tree). Admin lives under something like `app/(payload)/admin/[[...segments]]/`; config at `payload.config.ts` (or agreed root path matching Payload’s Next integration).
- [ ] Database adapter: `@payloadcms/db-postgres` using the pooled connection string from `lib/env.ts` (map `DATABASE_URL_POOLED`; do not sprinkle raw `process.env` in feature code).
- [ ] English only: do **not** enable Welsh/`cy` localization in this phase.
- [ ] `users` collection is staff-only (no parent accounts). Roles at minimum:
  - `admin` — full access
  - `editor` — content management (collections will expand in Spec 016)
  - `teacher` — reserved for class-scoped calendar/notices (enforcement can be completed when those collections exist)
- [ ] First admin user can be created via Payload’s first-user flow (or documented seed); collaborator can log into `/admin` locally.
- [ ] Public marketing routes continue to work; Payload does not break `pnpm build`.
- [ ] Security: Payload secret and DB URLs only via env; no secrets in client bundles; `/admin` is not advertised as a parent feature.
- [ ] Repo conventions preserved: Panda + React Aria for **public** UI; do not introduce Tailwind/shadcn for product UI. Payload’s own admin UI is allowed as-is.
- [ ] `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass.

## Out of scope

- School collections (`classes`, `events`, `notices`, `news`, `documents`, `push-subscriptions`) — Spec 016
- R2 / media uploads — Spec 016
- Public `/calendar`, `/classes/[slug]`, `.ics` — Spec 017
- Replacing `lib/content/*` getters with CMS — Spec 018
- Staff 2FA — Spec 021
- Welsh localization (deferred indefinitely until product asks)

## Notes

- Follow installed Payload + Next docs; this project’s Next version may differ from training data — check `node_modules` docs and Payload’s current Next App Router guide.
- Prefer a thin first PR: empty/minimal collections beyond `users`, prove login + deploy path.
- CSP may need careful Payload exceptions in a follow-up; do not weaken Spec 003 headers without documenting the exception in this or a linked security note.
