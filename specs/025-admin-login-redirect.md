# Spec 025 — Admin login redirect after Payload sign-in

**Status:** in-progress  
**Owner:** collaborator  
**Depends on:** Spec 015 (embedded Payload `/admin`)

## Goal

After staff submit a valid `/admin` login, the dashboard must appear without a manual refresh.

## Problem (observed)

Credentials succeed (`POST /api/users/login` sets `payload-token`). A full refresh then shows the dashboard. Until that refresh, the UI stays on login in a hung / looping state.

Payload’s login form does a client `router.push('/admin')` on the same catch-all page that also serves `/admin/login`. With Next.js `cacheComponents` and `partialPrefetching` enabled, that soft navigation can reuse an unauthenticated shell. Payload then `redirect()`s between `/admin` and `/admin/login`, and the transition never commits.

Payload 3.96 only has partial Cache Components support (layout `<Suspense>`). Full admin support landed later, in Payload 4. This app does not need Cache Components for the public marketing site.

## Acceptance criteria

- [ ] Staff can sign in at `/admin/login` and land on the dashboard without refreshing.
- [ ] Logout then login still works.
- [x] Public routes (`/` and a class page) still render.
- [x] Generated Payload files under `app/(payload)/` are not hand-edited.
- [x] `pnpm typecheck` and `pnpm lint` pass.

## Out of scope

- Upgrading to Payload 4
- Staff 2FA (Spec 021)
- Changing CSP, cookie `secure`, or session length
- Custom login UI

## Notes

- Chosen fix: turn off `cacheComponents` and `partialPrefetching` in `next.config.ts`. Next has no per-route opt-out.
- `export const instant` only works with Cache Components. Remove it from public pages when the flag is off (`/`, `/classes`, `/classes/[slug]`, `/calendar`).
- Do not set `NEXT_PUBLIC_ENABLE_ROUTER_CACHE_REFRESH` unless Cache Components is kept; that flag refreshes on every admin pathname change.
- Do not edit `app/(payload)/admin/[[...segments]]/page.tsx` or `app/(payload)/layout.tsx` (Payload regenerates them).
