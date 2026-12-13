# Spec 016 — CMS collections, seed classes, and media storage

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 2  
**Depends on:** Spec 015 (Payload `/admin` working)

## Goal

Add the core Payload collections for school content and class updates, seed Nursery–Year 6, and store uploads on Cloudflare R2 (S3-compatible) so staff can manage structured content without deploys.

## Prerequisites (accounts / env)

- **Cloudflare account + R2 bucket** required before upload collections work end-to-end. Create: bucket, API token with R2 read/write, public URL (or documented access pattern). Env names (values only in `.env.local` / Vercel):
  - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL`
- Neon + Payload foundation already live (Spec 015).
- No parent-facing accounts.

## Acceptance criteria

### Collections (English field labels; no `cy` locale)

- [ ] `classes` — `slug` (unique), `name`, `teacher` (display string), `colour` (token or hex for badges), `sortOrder`.
- [ ] `events` — `title`, `type` (`pe` | `swimming` | `library` | `trip` | `non-uniform` | `assembly` | `holiday` | `event`), `classes` (hasMany) + `isWholeSchool`, `date`, optional `time` (`HH:mm`, Europe/London), `repeatWeekly`, `repeatWeekday` (0–6), `repeatUntil`, optional `note`, `reminder` (default true).
- [ ] `notices` — `title`, `body`, `classes` + `isWholeSchool`, `urgent`, `sendPush`, read-only `pushSentAt` (push send behaviour wired in Spec 020).
- [ ] `news` — `title`, `date`, `tag`, `summary`, `body` (rich text), published status.
- [ ] `documents` (upload) — `title`, `category` (e.g. Policies, Letters, Forms, Term Dates), file upload to R2.
- [ ] Media upload collection (or shared upload) for images used by news/pages as needed, also on R2 via `@payloadcms/storage-s3`.
- [ ] `push-subscriptions` — `endpoint` (unique), `p256dh`, `auth`, followed class slugs (JSON or relationship); **admin-readable for counts/debug only**; not manually curated by editors. API writes land in Spec 020.

### Seed & access

- [ ] Seed eight classes: `nursery`, `reception`, `year-1` … `year-6` with sensible `sortOrder` and names.
- [ ] Role access: `admin` full; `editor` manages content collections; `teacher` can create/edit events and notices (class scoping enforced as far as practical in this phase).
- [ ] Staff can create sample event, notice, news item, and upload a PDF in `/admin`.
- [ ] Env names added to `.env.example` and validated in `lib/env.ts` (server-only).
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm build` pass.

## Out of scope

- Public calendar UI, class pages, `.ics` feeds — Spec 017
- Swapping `lib/content/*` to read from Payload — Spec 018
- Web Push send/subscribe APIs — Spec 020
- Welsh localization

## Notes

- Privacy: no parent logins, no parent/pupil PII fields on these collections.
- If R2 is delayed, collections can land first with local/upload stub only if explicitly agreed; default is R2 before calling this spec done.
- Colour field should work with existing Panda/theme tokens on the public site later — store a simple string, map in UI.
