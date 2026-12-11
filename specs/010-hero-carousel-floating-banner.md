# Spec 010 — Animated kids hero carousel & Coety-style curved translucent overlay

**Status:** done  
**Owner:** collaborator

## Goal

Replace the homepage hero's boy/girl circular avatars with a full-bleed illustrated school-kid background carousel (`public/placeholders/carousel-*.svg`) topped by a Coety-style full-width translucent frosted overlay containing the colourful pill navigation, Albert Primary School crest and lockup, bilingual motto, and a swooping downward SVG curve with a bold Albert green (`#148A3C`) border stroke. Pull the top of the 3 floating cards in `CoetyFloatingShowcase` slightly upward to overlap the bottom edge of the hero carousel.

## Acceptance criteria

- [x] 4 cheerful, full-width illustrated school-kid SVG scenes added in `public/placeholders/` (`carousel-classroom.svg`, `carousel-playground.svg`, `carousel-creative.svg`, `carousel-reading.svg`) and registered in `lib/content/placeholders.ts`. No real student photos.
- [x] `components/layout/SiteHeader.tsx` supports an overlay/ticker-only mode for the homepage while keeping the standard solid header for subpages, and exports reusable pill navigation (`SiteNav`) so both homepage overlay and subpages share the exact same nav links, colours, and a floating overlay mobile/tablet menu (`< lg`) that opens above the hero lockup without shifting layout (dismissible via Escape or outside click).
- [x] `components/home/Hero.tsx` removes the left/right boy and girl circular avatars and renders:
  - Full-bleed background image carousel (`minH: { base: "540px", md: "660px", xl: "740px" }`) extending behind the translucent top overlay, with smooth crossfade transitions, auto-advance paused on hover/focus and disabled under `prefers-reduced-motion: reduce`, plus accessible previous/next buttons and slide indicators.
  - Full-width translucent white/frosted top overlay immediately below the dark-green news ticker bar: colourful pill nav row, Albert Primary School crest (`/albert-logo.png`) and lockup, stacked bilingual motto (English + Welsh), and a full-width swooping downward SVG curve with a bold Albert green (`#148A3C`) curved border stroke.
  - Lower visible carousel area: centred white cycling value word with horizontal dashes/underline (`- BELONGING -` / `- GROWING -` / `- SUCCEEDING -`) and a subtle downward scroll chevron.
- [x] `components/home/CoetyFloatingShowcase.tsx` pulls the top of its 3 floating cards slightly upward so they overlap the bottom edge of the hero carousel cleanly without clipping.
- [x] `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.

## Out of scope

- Real student photography (requires CMS + legal/parental consent workflow)
- Static core school pages (Spec 011) and CMS-ready archive pages (Spec 012)
