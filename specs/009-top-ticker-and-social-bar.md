# Spec 009 — Top running news ticker & social bar

**Status:** done  
**Owner:** collaborator

## Goal

Enhance the top utility bar in `SiteHeader` with a dark green running news ticker (`#0F5C2C` background, `#FFFFFF` text) and a compact top-right social & contact strip (Facebook, Twitter/X, Instagram, and school phone link) that works smoothly across desktop and mobile viewports down to 360px.

## Acceptance criteria

- [x] `lib/content/home.ts` defines `tickerItems` (latest newsletter, ParentPay info, welcome/term notices) and `socialLinks` (Facebook placeholder `#`, Twitter/X placeholder `#`, Instagram `@albertprimaryschool`).
- [x] `components/layout/NewsTicker.tsx` renders a seamless CSS marquee inside the top utility bar with dark green background (`var(--color-utility)`) and crisp white text (`var(--color-utility-fg)`).
- [x] Marquee animation in `app/globals.css` pauses on hover and keyboard focus (`:focus-within`) and stops cleanly under `prefers-reduced-motion: reduce` (hiding duplicated marquee items for screen-reader and keyboard clarity).
- [x] `components/layout/SiteHeader.tsx` mounts `NewsTicker` alongside a compact top-right bar with accessible SVG icons for Facebook, Twitter/X, and Instagram plus the school phone link.
- [x] Responsive layout works down to 360px without horizontal overflow.
- [x] `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.

## Out of scope

- Live CMS-backed ticker feed (future Payload CMS spec)
- Hero kids carousel & Coety curved overlay banner (Spec 010)
- Additional static and CMS-ready pages (Specs 011–012)
