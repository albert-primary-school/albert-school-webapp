# Spec 021 — CMS hardening and launch prep

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 7  
**Depends on:** Specs 015–020 substantially complete for the launch slice you intend to ship

## Goal

Make staff CMS + class updates production-ready: staff 2FA, security/ops checks, accessibility and performance bars, and real-device verification of calendar subscribe and push.

## Prerequisites (accounts / env)

- All secrets present in Vercel for Production (and Preview if used): DB, `PAYLOAD_SECRET`, R2, VAPID, `CRON_SECRET`.
- Optional later (not blocking CMS launch unless product requires):
  - **Resend** account for contact-form email to the office (no PII stored in DB)
  - Cloudflare DNS / proxy in front of the site
- Neon: consider paid tier if cron reminders must not wait on cold starts.

## Acceptance criteria

### Security & staff access

- [ ] Staff 2FA enabled for Payload users before public reliance on `/admin`
- [ ] Confirm no parent auth; push data remains anonymous endpoint + keys + class slugs
- [ ] Cron route rejects unauthenticated requests; subscribe APIs have basic abuse protections (rate limit or equivalent — document choice)
- [ ] CSP / headers still meet Spec 003 intent; any Payload/SW exceptions documented
- [ ] Secret scan / audit CI still green; no secrets in repo

### Quality gates

- [ ] WCAG 2.2 AA-oriented checks on key public routes (reuse Spec 013 a11y audits where applicable)
- [ ] Mobile Lighthouse performance target ≥ 90 on primary landing and `/classes` (or document justified exceptions)
- [ ] `pnpm build` passes; production deploy smoke: `/`, `/admin` login, one class page, one `.ics` download

### Device / integration matrix (manual checklist in PR)

- [ ] Apple Calendar and Google Calendar subscribe/import for one class feed
- [ ] Android/Chrome PWA install + push receive for a test notice
- [ ] iOS Home Screen install path + push (document Safari constraints)
- [ ] Evening reminder cron verified in a staging/preview window or controlled production test with `CRON_SECRET`

### Ops handoff

- [ ] Short runbook: how staff log in, create event/notice, where parents subscribe, how to rotate VAPID/DB if needed
- [ ] Neon ownership transfer / school email invite noted as optional ops step (not a code blocker)

## Out of scope

- Native mobile apps
- Welsh localization
- Full secondary-school feature set
- Replacing the school’s existing safeguarding/personal messaging systems

## Notes

- Prefer fixing launch blockers over new features in this phase.
- Contact form + Resend only if product explicitly wants it in the same launch; otherwise leave a stub/spec follow-up.
