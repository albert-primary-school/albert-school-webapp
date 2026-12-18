# Headteacher demo walkthrough (Specs 016–020)

## Before the meeting

1. Commit/push this branch (or deploy from local).
2. In **Vercel → Project → Settings → Environment Variables**, set (Production + Preview):
   - Existing: `DATABASE_URL`, `DATABASE_URL_POOLED`, `PAYLOAD_SECRET`
   - New (copy from local `.env.local` — never commit):
     - `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
     - `VAPID_PRIVATE_KEY`
     - `VAPID_SUBJECT` (`mailto:office@albertprimary.co.uk`)
     - `CRON_SECRET`
3. Redeploy so the new env vars are live.
4. Confirm the GitHub commit shows a **green Vercel deploy check** (separate from GitHub Actions CI). CI green alone does not mean Production updated.
5. Locally (against the same Neon DB already seeded): `pnpm seed:demo` if you need to refresh demo rows.
6. Warm the site: open `/`, `/classes`, `/admin` once before the meeting.
7. Prefer **Android Chrome** for the live push demo. Rehearse iOS Share → Add to Home Screen if needed.

## Live script (~5 minutes)

1. Open the Vercel URL → **Classes** in the nav.
2. Tap **Install app** (or iOS Share → Add to Home Screen).
3. Open **Year 3**.
4. Tap **Get notifications for Year 3** and allow notifications.
5. Optionally show **Add Year 3 to my calendar** (webcal / `.ics`).
6. Open `/admin` on a laptop → **Notices** → open “Demo push notice…” → tick **Send push** → Save.
7. Phone should show the notification; tap it to return to the class page.
8. Show `/calendar`, filter by Year 3, mention whole-school vs class events dated **tomorrow**.

## Carousel pictures on the live site

Follow [Spec 024](../specs/024-r2-upload-storage.md): private R2 bucket, the four `R2_*` names in `.env.local` and in Vercel, then `pnpm upload:r2` and a Production redeploy. Local `/hero-slides`, `/media`, and `/documents` stay the fallback until those keys are set.

## Troubleshooting deploy status

- **CI green ≠ Vercel live.** GitHub Actions builds with dummy DB URLs; Vercel uses real env. A failed Vercel build leaves the previous Production deploy online (so `/admin` or `/classes` can 404).
- Watch the **Vercel status check** on the commit/PR, and enable **failed deployment** notifications in Vercel (Project/Team → Notifications) so email fires when the deploy fails.
- If the Vercel build log shows `Invalid URL` for `DATABASE_URL` / `DATABASE_URL_POOLED`, the values are present but malformed — paste full Neon `postgresql://` strings with **no quotes**, then Redeploy.
- Optional: require the Vercel check on `main` in GitHub branch protection so “done” means deploy succeeded, not only CI.

## Out of this demo

- Spec 018 (CMS-backed archives), Spec 021 (2FA/hardening), governors role, Hwb SSO.
