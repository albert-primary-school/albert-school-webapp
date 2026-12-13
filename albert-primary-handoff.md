# Albert Primary School — Technical Handoff Document

This document captures the architecture, data models, and feature requirements for the Albert Primary School website and parent updates app (Stage 1 + Stage 2).

The Next.js project, brand colours, and theme are already set up on the target machine. Use this document to create detailed implementation plans for the database, Payload CMS, class-wise calendar, PWA, and class-wise Web Push notifications.

> **Security note:** This file contains no secrets, keys, passwords, or personal data. All sensitive values are listed as environment variable names only.

---

## 1. Product Scope & Privacy Rules

We are building **Stage 1** and **Stage 2** in one Next.js codebase:

- **Stage 1 (Website + Staff CMS):**
  - Bilingual English (`en`) and Welsh (`cy`) site.
  - Staff manage all content through `/admin` (Payload CMS) with no developer or deploy needed: pages, news, information board, calendar events, term dates, PDF documents, and parent info.
  - Every calendar event can be tagged by class (or `"all"` for whole-school) from day one.
- **Stage 2 (Class Updates — No Parent PII):**
  - Solves: *"When is PE day? When is the trip? Is it non-uniform on Friday?"*
  - Parents get class updates in three ways:
    1. **Class page** (`/classes/[slug]`) showing weekly repeating days (PE, swimming, library), this week at a glance, upcoming dates, and class notices.
    2. **Calendar subscription** (`/api/calendar/[slug]`) — one-tap `webcal://` subscribe or `.ics` download for Apple, Google, and Outlook calendars, with automatic reminders.
    3. **Phone push notifications** — after installing the site as a PWA, parents pick which classes to follow and receive Web Push alerts.
- **Strict Privacy Rule (UK GDPR):**
  - **No parent logins, no parent names, no parent emails, no pupil names or photos** on class pages.
  - Push notifications store only an anonymous browser push subscription (`endpoint`, `p256dh`, `auth`) and the list of followed class slugs. One click unsubscribes and deletes the token.
  - One-way notice board only. Personal/sensitive messages stay on the school's existing system.

---

## 2. Target Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js (App Router, React, TypeScript) | Already set up on target machine |
| Styling | Tailwind CSS + shadcn/ui + Lucide icons | Already set up on target machine |
| CMS / Admin | Payload CMS (v3, embedded in Next.js at `/admin`) | Single repo, single deploy |
| Database | PostgreSQL on **Neon** (London or EU region) | UK GDPR friendly, `@payloadcms/db-postgres` |
| File storage | **Cloudflare R2** | PDFs & media via `@payloadcms/storage-s3` |
| Hosting & Cron | **Vercel** | Automatic deploys + Vercel Cron for scheduled reminders |
| Push | Web Push (`web-push` npm package + VAPID) | Free, no app store required |
| Calendar feeds | Standard iCalendar (`.ics`) via Next.js Route Handler | `webcal://` + `.ics` download |
| Contact form email | Resend | Emails sent to school office (no DB storage of PII) |
| DNS / Protection | Cloudflare | Free tier |

---

## 3. Database Setup (Neon Postgres)

### Cloud setup (Neon)
1. Create a Neon project in the **London (`eu-west-2`)** or **Frankfurt (`eu-central-1`)** region.
2. Create a database (e.g. `albert_primary`) and copy the pooled connection string into `.env.local` (and Vercel project env vars) as `DATABASE_URI`.
3. Note: On Neon's free tier, the database sleeps when idle (~1s cold start on first admin click). For Stage 2 scheduled reminders, upgrading to a paid Neon tier is recommended so cron jobs do not wait on wake-up.

### Local development option
- Either point `DATABASE_URI` to a dedicated Neon dev branch, or run local Postgres via Docker (`postgres:16-alpine`) and set `DATABASE_URI=postgresql://postgres:postgres@localhost:5432/albert_primary`.

### Environment variables (names only — generate real values locally)

```bash
# Database (Neon Postgres)
DATABASE_URI=

# Payload CMS
PAYLOAD_SECRET=

# Cloudflare R2 (S3-compatible storage for PDFs & images)
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

# Web Push (generate via: npx web-push generate-vapid-keys)
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=mailto:office@albertprimary.example

# Vercel Cron protection
CRON_SECRET=

# Contact form email (optional for Stage 1)
RESEND_API_KEY=
```

---

## 4. Payload CMS Setup (`/admin`)

Embed Payload CMS v3 directly inside the Next.js App Router project (`src/app/(payload)/admin/[[...segments]]/page.tsx` and `src/payload.config.ts`).

### Core Payload configuration
- **Database adapter:** `@payloadcms/db-postgres` using `DATABASE_URI`.
- **Storage adapter:** `@payloadcms/storage-s3` configured for Cloudflare R2 endpoint, attached to the `media` / `documents` upload collections.
- **Localization:** Enable Payload localization with locales `en` (default) and `cy` (Welsh), with `fallback: true`.
- **Auth & Roles (`users` collection):**
  - Staff accounts only (no parents).
  - Roles:
    - `admin`: Full access to all collections, users, and settings.
    - `editor`: Manage pages, news, documents, calendar events, and notices.
    - `teacher`: Create/edit calendar events and notices scoped to their assigned class(es).
  - Enable two-factor authentication (2FA) for staff accounts before launch.

### Collections & Data Model

#### 1. `classes`
Represents each year group / class.

| Field | Type | Notes |
|---|---|---|
| `slug` | `text` (unique, indexed) | e.g. `nursery`, `reception`, `year-1` … `year-6` |
| `name` | `text` (localized: `en`, `cy`) | e.g. `Year 3` / `Blwyddyn 3` |
| `teacher` | `text` | Display name, e.g. `Miss Morgan` |
| `colour` | `text` | Tailwind colour token or hex for class badge |
| `sortOrder` | `number` | Controls display order (Nursery -> Year 6) |

#### 2. `events` (Calendar & Weekly Class Days)
Supports both one-off events and weekly repeating class days (PE, swimming, library).

| Field | Type | Notes |
|---|---|---|
| `title` | `text` (localized: `en`, `cy`) | e.g. `PE day – come in PE kit` |
| `type` | `select` | `pe`, `swimming`, `library`, `trip`, `non-uniform`, `assembly`, `holiday`, `event` |
| `classes` | `relationship` (`classes`, hasMany) + `isWholeSchool` (`checkbox`) | Whole-school events appear on every class page and `.ics` feed |
| `date` | `date` (YYYY-MM-DD) | Start date (or single date for one-off events) |
| `time` | `text` (optional) | `HH:mm` in `Europe/London` (omit for all-day events) |
| `repeatWeekly` | `checkbox` | If true, repeats weekly |
| `repeatWeekday` | `number` (0=Sun … 6=Sat) | Required when `repeatWeekly` is true |
| `repeatUntil` | `date` (YYYY-MM-DD) | Term end date; required when `repeatWeekly` is true |
| `note` | `textarea` (localized, optional) | Extra parent-facing detail |
| `reminder` | `checkbox` (default `true`) | Controls `.ics` `VALARM` and evening-before push reminder |

#### 3. `notices` (Class Notices & Info Board)
Short, timely updates posted by staff.

| Field | Type | Notes |
|---|---|---|
| `title` | `text` (localized: `en`, `cy`) | Short headline |
| `body` | `textarea` (localized: `en`, `cy`) | Notice text |
| `classes` | `relationship` (`classes`, hasMany) + `isWholeSchool` (`checkbox`) | Target audience |
| `urgent` | `checkbox` | Highlights notice on info board / class page |
| `sendPush` | `checkbox` | When ticked on publish, triggers Web Push to matching subscribers |
| `pushSentAt` | `date` (read-only) | Prevents duplicate push sends on subsequent edits |

#### 4. `news`
- `title` (localized), `date`, `tag`, `summary` (localized), `body` (richText, localized), `published` status.

#### 5. `documents` (Upload collection -> Cloudflare R2)
- `title` (localized), `category` (select: Policies, Letters, Forms, Term Dates, etc.), `updatedAt`, file upload (PDF).

#### 6. `push-subscriptions` (Anonymous Web Push tokens)
Managed via API routes (not manually edited by staff, viewable by `admin` only for counts/debugging).

| Field | Type | Notes |
|---|---|---|
| `endpoint` | `text` (unique, indexed) | Push service URL |
| `p256dh` | `text` | Browser public encryption key |
| `auth` | `text` | Browser auth secret |
| `classes` | `json` or `relationship` (`classes`, hasMany) | Array of followed class slugs |
| `createdAt` / `updatedAt` | `date` | Auto-managed |

---

## 5. Class-Wise Calendar Functionality

### Date & Recurrence Expansion
- Store dates as ISO `YYYY-MM-DD` (UTC date math, timezone `Europe/London` for timed events).
- Provide a pure helper `expandEvents(events, fromDate, toDate)` that returns sorted `Occurrence[]` (`{ event, date }`):
  - One-off events: include if `date` is within `[fromDate, toDate]`.
  - Weekly repeating events: start at `max(event.date, fromDate)`, advance to `nextWeekday(start, repeatWeekday)`, step by +7 days until `min(repeatUntil, toDate)`.
  - Sort by `date` ascending, then `time` ascending.
- Provide `forClass(events, slug)` returning events where `isWholeSchool` is true or `classes` includes `slug`.

### Calendar Page UI (`/calendar`)
- Sticky class filter bar: **"All (whole school)"** + pill buttons for each class (`Nursery` … `Year 6`).
- When **"All"** is selected, hide weekly repeating class-routine events (PE/swimming/library) so the whole-school view stays clean; when a specific class is selected, show both that class's repeating events and whole-school events.
- Group occurrences by week (`Week beginning <date>` / `Wythnos yn dechrau <date>`).
- Highlight today's rows.
- Show event type badge (`pe`, `swimming`, `library`, `trip`, `non-uniform`, `assembly`, `holiday`, `event`), title, optional time, and clickable class links.
- When a specific class is selected, show an **"Add [Class] to my calendar"** link pointing to `/api/calendar/[slug]`.

### Per-Class `.ics` Calendar Feed (`/api/calendar/[slug]`)
- `GET /api/calendar/[slug]` returns `Content-Type: text/calendar; charset=utf-8` and `Cache-Control: no-store` (or short revalidate).
- Validates `slug` against `classes` (404 if unknown).
- Emits valid `VCALENDAR` (VERSION 2.0, `X-WR-CALNAME:Albert Primary – <Class Name>`, `X-WR-TIMEZONE:Europe/London`, `REFRESH-INTERVAL;VALUE=DURATION:PT6H`, `X-PUBLISHED-TTL:PT6H`).
- For each event in `forClass(events, slug)`:
  - `UID:<event.id>@albertprimary`
  - All-day events: `DTSTART;VALUE=DATE:YYYYMMDD` and `DTEND;VALUE=DATE:<next day>`
  - Timed events: `DTSTART;TZID=Europe/London:YYYYMMDDTHHmm00` and `DURATION:PT1H`
  - Repeating events: `RRULE:FREQ=WEEKLY;BYDAY=<SU|MO|TU|WE|TH|FR|SA>;UNTIL=YYYYMMDD`
  - Reminders (`event.reminder === true`): `BEGIN:VALARM` with `ACTION:DISPLAY`, `TRIGGER:-PT6H` for all-day events (evening before) or `TRIGGER:-PT1H` for timed events.
- On the class page (`/classes/[slug]`), provide a `CalendarSubscribe` component with:
  - Primary button: opens `webcal://<host>/api/calendar/<slug>` (one-tap subscribe on iOS/macOS/Android/Outlook).
  - Secondary button: direct `.ics` download (`download="albert-<slug>.ics"`).

---

## 6. Progressive Web App (PWA) Functionality

### Manifest (`src/app/manifest.ts`)
- `name`: `"Albert Primary School"`
- `short_name`: `"Albert Primary"`
- `start_url`: `"/classes"`
- `display`: `"standalone"`
- `background_color` & `theme_color`: match the brand theme already configured on the target laptop.
- `icons`: include both `any` and `maskable` icons (PNG 192x192, 512x512, plus SVG if desired, so iOS and Android both install cleanly). Also include Apple touch icon metadata in `app/layout.tsx`.

### Service Worker (`public/sw.js`)
- `install`: `self.skipWaiting()`
- `activate`: `self.clients.claim()`
- `push`: parse `event.data.json()` (`{ title, body, url, tag }`) and call `self.registration.showNotification(title, { body, icon, badge, tag, data: { url } })`.
- `notificationclick`: close notification, focus an existing app window and navigate to `data.url`, or open a new window at `data.url` (default `/classes`).

### Install UX
- `InstallAppButton` client component:
  - Registers `/sw.js` on mount.
  - Listens for `beforeinstallprompt` (Android/Chrome/Edge) and triggers `.prompt()` on click.
  - Detects `(display-mode: standalone)` via `matchMedia` to show an "Installed" state.
  - Falls back to a short prompt pointing to the Parent Info install guide (essential for iOS Safari, where parents tap **Share -> Add to Home Screen** before enabling push notifications).

---

## 7. Class-Wise Web Push Notifications

Replace the prototype's 8-second polling with real Web Push (`web-push` library) backed by Neon Postgres.

### Client Flow (`FollowClassButton` + `lib/push.ts`)
1. Parent clicks **"Get notifications"** on a class page (or toggles classes in a "My classes" picker).
2. Client registers `/sw.js`, requests `Notification.requestPermission()`, and calls `registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(NEXT_PUBLIC_VAPID_PUBLIC_KEY) })`.
3. Client sends `POST /api/push/subscribe` with `{ subscription, classes: string[] }`.
4. Local UI state mirrors followed classes (and syncs across tabs) so the button immediately reflects "Following".
5. Clicking again when unfollowing the last class calls `POST /api/push/unsubscribe` (or updates `classes` to `[]` and deletes the row from `push-subscriptions`).

### Server API Routes
- `POST /api/push/subscribe` — upserts a row in `push-subscriptions` keyed by `endpoint`, storing `p256dh`, `auth`, and the array of `classes`.
- `POST /api/push/unsubscribe` — deletes the `push-subscriptions` row for the given `endpoint`.

### Sending Push Notifications
1. **Immediate notice push (Payload `afterChange` hook on `notices`):**
   - When a notice is published with `sendPush: true` and `pushSentAt` is empty:
     - Query `push-subscriptions` where `classes` overlaps the notice's `classes` (or all subscribers if `isWholeSchool` is true).
     - Send Web Push payload `{ title, body, url: "/classes/<slug>", tag: "notice-<id>" }` using `web-push`.
     - If a push service returns `404` or `410` (expired/revoked subscription), delete that subscription row from Postgres automatically.
     - Set `pushSentAt` to now so edits do not re-send.
2. **Scheduled evening-before reminders (Vercel Cron -> `GET /api/cron/reminders`):**
   - Protect route with `Authorization: Bearer ${CRON_SECRET}`.
   - Schedule in `vercel.json` (e.g., daily at `18:00` UK time).
   - Expand tomorrow's events (`expandEvents(events, tomorrow, tomorrow)`) where `reminder === true`.
   - Group tomorrow's reminders by class and send one concise push per matching subscriber (e.g. `"Tomorrow for Year 3: PE day – come in PE kit"`).

---

## 8. Suggested Build Order for the Other Agent

When creating detailed implementation plans on the other laptop, break the work into these vertical slices:

1. **Database & Payload CMS foundation** — Install Payload v3 + `@payloadcms/db-postgres`, connect to Neon (`DATABASE_URI`), configure `/admin`, locales (`en`/`cy`), and `users` roles.
2. **Collections & R2 storage** — Add `classes`, `events`, `notices`, `news`, `documents` (with `@payloadcms/storage-s3` for Cloudflare R2), and `push-subscriptions`. Seed the 8 classes (`nursery` through `year-6`).
3. **Class-wise Calendar & `.ics` feeds** — Build `dates.ts` recurrence expansion, `/calendar` page with class filter, `/classes/[slug]` page, and `/api/calendar/[slug]` `.ics` route + `CalendarSubscribe`.
4. **PWA** — Add `app/manifest.ts`, `public/sw.js`, PNG/SVG icons, `InstallAppButton`, and the iOS/Android install guide on `/parents`.
5. **Class-wise Web Push & Scheduled Reminders** — Add `web-push` helper, `/api/push/subscribe` & `/api/push/unsubscribe`, `FollowClassButton`, Payload `afterChange` hook on `notices`, and `/api/cron/reminders` with `vercel.json`.
6. **Hardening & Launch prep** — Enable 2FA for staff, verify WCAG 2.2 AA & mobile Lighthouse >= 90, test iOS Home Screen PWA push + Android push + Apple/Google `.ics` subscription end to end.
