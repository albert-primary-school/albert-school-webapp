# Spec 020 — Class-wise Web Push and scheduled reminders

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 6  
**Depends on:** Spec 016 (`push-subscriptions`, `notices`, `events`); Spec 017 (class pages); Spec 019 (service worker)

## Goal

Parents follow classes anonymously and receive Web Push for published notices and evening-before event reminders — with **no** parent accounts, emails, or pupil PII.

## Prerequisites (accounts / env)

- **No push-vendor account.** Generate VAPID keys locally (`npx web-push generate-vapid-keys`).
- Env (names in `.env.example`; values in `.env.local` / Vercel only):
  - `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
  - `VAPID_PRIVATE_KEY`
  - `VAPID_SUBJECT` (mailto: school office contact)
  - `CRON_SECRET` (protects cron route)
- Vercel Cron via `vercel.json` (same Vercel project — no new account).
- Neon should be reliable for scheduled jobs; paid Neon tier recommended before relying on production cron (document as ops note; do not block implementation).

## Acceptance criteria

### Client

- [ ] `FollowClassButton` (and/or “My classes” picker) on class pages:
  - Registers SW, requests notification permission, `pushManager.subscribe` with VAPID public key
  - `POST /api/push/subscribe` with `{ subscription, classes: string[] }`
  - Unfollow last class → `POST /api/push/unsubscribe` (or empty classes + delete row)
  - UI reflects following state (local + cross-tab as practical)

### Server APIs

- [ ] `POST /api/push/subscribe` upserts `push-subscriptions` by `endpoint` (`p256dh`, `auth`, class slugs)
- [ ] `POST /api/push/unsubscribe` deletes by `endpoint`
- [ ] Store only anonymous push material + class slugs — never parent name/email

### Sending

- [ ] Payload `afterChange` (or equivalent) on `notices`: when published with `sendPush` and empty `pushSentAt`, send to overlapping subscribers (or all if whole-school); set `pushSentAt`; delete subs that return 404/410
- [ ] `GET /api/cron/reminders` protected by `Authorization: Bearer ${CRON_SECRET}`:
  - Expands tomorrow’s events with `reminder === true`
  - Groups by class; one concise push per matching subscriber
  - Scheduled in `vercel.json` for evening UK time (e.g. 18:00 Europe/London — document cron expression vs Vercel UTC)
- [ ] Push helper uses `web-push` from a server-only module; private key never exposed to the client
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm build` pass; manual proof on one Android Chrome install and documented iOS Home Screen limitation/test

## Out of scope

- Parent login / email digests
- Polling fallbacks
- Staff 2FA / Lighthouse gate — Spec 021
- Storing message content beyond what is needed to send the push payload

## Notes

- Privacy rule is hard: one-click unsubscribe deletes the token.
- Personal/sensitive messages stay off this channel (school’s existing system).
- Rate limiting / abuse protection for subscribe endpoints should be considered here or immediately in Spec 021 if omitted.
