# Spec 019 — PWA install shell

**Status:** proposed  
**Owner:** collaborator  
**Plan phase:** 5  
**Depends on:** Spec 017 (`/classes` routes exist as a sensible `start_url` target)

## Goal

Make the site installable as a Progressive Web App so parents can add Albert Primary to their home screen, with a service worker ready for Web Push in Spec 020.

## Prerequisites (accounts / env)

- No new SaaS accounts.
- Brand colours/theme already in this repo — use those for `theme_color` / `background_color`.
- Icons: generate or export PNG 192 and 512 (`any` + `maskable`) plus Apple touch icon; store under `public/`.

## Acceptance criteria

- [ ] `app/manifest.ts` (or Next-supported equivalent) sets:
  - `name`: Albert Primary School
  - `short_name`: Albert Primary
  - `start_url`: `/classes` (or `/classes` index if introduced; otherwise a classes listing / documented fallback)
  - `display`: `standalone`
  - `background_color` / `theme_color` matching agreed theme
  - icons including `any` and `maskable`
- [ ] Apple touch icon / relevant metadata in root layout
- [ ] `public/sw.js` (or Next-integrated SW approach documented in the PR) handles:
  - `install` → `skipWaiting`
  - `activate` → `clients.claim`
  - `push` → show notification from JSON `{ title, body, url, tag }` (payload sending comes in Spec 020)
  - `notificationclick` → focus/open `data.url` (default `/classes`)
- [ ] `InstallAppButton` client component: registers SW, handles `beforeinstallprompt` where available, detects standalone display mode, and falls back to short iOS “Share → Add to Home Screen” guidance (link to parent info / install guide)
- [ ] Parent-facing install guidance appears on an appropriate existing parents/info route (English)
- [ ] Does not break non-PWA browsing; `pnpm build` passes
- [ ] CSP / security headers updated only as needed for SW/manifest, with exceptions documented

## Out of scope

- Push subscribe UI and server send — Spec 020
- App Store / Play Store native apps
- Offline-first full site caching strategy beyond what install/push requires

## Notes

- Prefer minimal SW surface: push + notification click first; avoid aggressive offline caching of authenticated or admin routes.
- iOS requires Add to Home Screen before Web Push works — document that clearly for parents.
- The manifest must live at `app/manifest.ts` (root of `app/`), not inside a route group such as `app/(frontend)/` — otherwise Next does not generate `/manifest.webmanifest` and Chrome reports the app cannot be installed.
