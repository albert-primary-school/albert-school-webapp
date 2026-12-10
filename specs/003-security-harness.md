# Spec 003 — Security and safety harness

**Status:** done  
**Owner:** collaborator

## Goal

Establish a lean security and safety harness for the Albert School webapp before real features land: HTTP security headers, validated env access, dependency and secret scanning in CI, and PR checklists that keep agents and humans honest.

## Acceptance criteria

- [x] `next.config.ts` sets security headers for all routes: CSP, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, and frame protection (`frame-ancestors` / equivalent).
- [x] `.env.example` exists (even if empty of secrets) and documents how env is managed (local + Vercel).
- [x] App code reads environment only through a validated `lib/env.ts` module (Zod); no ad-hoc `process.env` in feature code.
- [x] Dependabot is configured for npm and GitHub Actions (weekly).
- [x] CI runs a secret scan (gitleaks CLI) on push/PR to `main`.
- [x] CI runs a production dependency audit gate (`pnpm audit --prod --audit-level=high`).
- [x] A PR template reminds authors to link a spec, note security impact, and cover behaviour with tests when applicable.
- [x] Agent/security rules forbid inventing credentials, weakening CSP without a spec, adding tracking without product approval, and logging or exposing PII/student data.

## Out of scope

- Authentication, sessions, or RBAC
- Rate limiting / bot protection (add when forms or admin login appear)
- CODEOWNERS (add when maintainers are known)
- Branch protection settings in GitHub UI (document as a manual follow-up)
- Analytics / third-party script CSP exceptions
- Installing Vitest or Playwright (see Spec 004; add with first real feature)

## Notes

- Prefer Next `headers()` in config over middleware until request-time logic is needed.
- `next/font` self-hosts fonts at build time; CSP need not allow `fonts.googleapis.com` unless that changes.
- Treat any future student/parent data as sensitive; prefer Server Components and server-only modules for privileged work.
- Safeguarding: no student photos or PII without an explicit CMS/consent workflow (product + legal).
- Rate limiting and bot protection belong in a later spec when contact forms or auth appear.
- Secret scan uses the gitleaks CLI so org repos do not need `GITLEAKS_LICENSE`; optionally switch to `gitleaks/gitleaks-action` later.
- Manual follow-up: GitHub branch protection on `main` (require CI, no direct pushes). CODEOWNERS when maintainers are known.
