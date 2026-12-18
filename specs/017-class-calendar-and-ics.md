# Spec 017 — Class calendar, class pages, and `.ics` feeds

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 3  
**Depends on:** Spec 016 (`classes`, `events`, `notices` populated)

## Goal

Give parents class-scoped calendar visibility without accounts or PII: a filterable `/calendar`, per-class pages at `/classes/[slug]`, and subscribe/download via `/api/calendar/[slug]` (`.ics` / `webcal`).

## Prerequisites (accounts / env)

- No new SaaS accounts. Uses existing Neon + Payload data.
- Public UI must follow this repo’s Panda + React Aria design system and theme.

## Acceptance criteria

### Date helpers (`lib/` pure modules)

- [ ] `expandEvents(events, fromDate, toDate)` returns sorted occurrences `{ event, date }`:
  - One-off: include if `date` in range
  - Weekly: from `max(event.date, fromDate)`, align to `repeatWeekday`, step +7 until `min(repeatUntil, toDate)`
  - Sort by date then time
- [ ] `forClass(events, slug)` includes whole-school (`isWholeSchool`) or events related to that class slug
- [ ] Unit/behaviour tests for expansion edge cases (weekday align, until bound, empty range) if Vitest is already in the repo; otherwise add focused tests when introducing the helper

### `/calendar`

- [ ] Sticky class filter: “All (whole school)” + one control per class (Nursery → Year 6)
- [ ] “All” hides weekly class-routine types (`pe` / `swimming` / `library`); a specific class shows that class’s repeating + whole-school events
- [ ] Occurrences grouped by week; today highlighted; type badge, title, optional time, class links
- [ ] When a class is selected, show “Add [Class] to my calendar” as a subscription to the feed (same control as the class page). That label must not point at the https file response.

### `/classes/[slug]`

- [ ] 404 for unknown slug
- [ ] Shows weekly repeating days, this week at a glance, upcoming dates, and class notices
- [ ] **No** parent names, emails, pupil names, or pupil photos
- [ ] `CalendarSubscribe` UI: primary subscribe, secondary `.ics` download (https feed). Subscribe is `webcal://` where the OS accepts it. On Android, including an installed standalone PWA, same-window `webcal:` is dropped, so the primary control is an `intent:` URL with `scheme=webcal` (a real subscription). It is not a toggle and a past click must not disable it.

### `/api/calendar/[slug]`

- [ ] `GET` returns `text/calendar; charset=utf-8` with conservative cache headers (`no-store` or short revalidate)
- [ ] Valid VCALENDAR 2.0: `X-WR-CALNAME`, `X-WR-TIMEZONE:Europe/London`, refresh hints (~6h)
- [ ] All-day vs timed events, `RRULE` for weekly, `VALARM` when `reminder` is true (−6h all-day / −1h timed)
- [ ] Unknown slug → 404

### Quality

- [ ] Server Components by default; client only for filter/subscribe interactions as needed
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm build` pass; smoke-check subscribe/download manually on one class

## Out of scope

- Web Push / PWA install — Specs 019–020
- Replacing news/policies archive getters — Spec 018
- Parent authentication

## Notes

- English copy only.
- Keep route handlers thin; put ICS serialization and expansion in `lib/`.
- Android subscribe handoff: `intent://<host>/api/calendar/<slug>#Intent;scheme=webcal;...`. Fallback if no calendar app handles `webcal` is Google Calendar’s https subscribe URL (`cid` = the same webcal feed), not a one-off file. “Download .ics” stays the https feed.
