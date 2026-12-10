# Spec 001 — Hello World Next.js scaffold

**Status:** done  
**Owner:** collaborator (smoke test for Vercel)

## Goal

Scaffold a Next.js application with TypeScript that shows **Hello World** on the Vercel deployment URL, so the head teacher can confirm the connected Vercel account is deploying from this GitHub repo.

## Acceptance criteria

- [ ] Repo contains a Next.js + TypeScript app at the repository root.
- [ ] Visiting the Vercel production (or latest main) deployment URL shows a clear **Hello World** message.
- [ ] App builds successfully with `pnpm run build`.
- [ ] This spec file is committed to the repository under `specs/`.

## Out of scope

- Branding, design system, or school content
- Authentication, CMS, or database
- Custom domain DNS changes
- Feature work beyond the smoke-test page

## Notes

- Push target for this smoke test: `main` (temporary; prefer PRs for later work).
- If no Vercel deployment appears after push, the school admin must connect the Vercel project to `albert-primary-school/albert-school-webapp`.
