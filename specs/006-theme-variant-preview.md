# Spec 006 — Theme variant preview (head-teacher review)

**Status:** superseded (see Spec 008)  
**Owner:** collaborator

## Goal

Allow the head teacher to compare **~10 visual variants** of the homepage on the **same Albert content**, using a sticky top switcher, so a preferred look can be chosen in a meeting.

## Acceptance criteria

- [x] Exactly 10 named variants defined in `lib/theme/variants.ts` (palette + pattern flags).
- [x] Sticky `VariantSwitcher` on the homepage (preview mode) with short labels for each variant.
- [x] Switching updates `data-theme` / CSS variables without forking the page tree.
- [x] Active variant reflected in `?variant=` query param (shareable URL); optional localStorage sync.
- [x] Variants are visually distinct (see list below).
- [x] Switcher can be gated/hidden later via env flag after a winner is chosen.
- [x] Mobile and desktop both remain usable for every variant.

## Variant list

1. **Coety Classic (`coetyShowcase`)** — Albert crest, light flowing gradient, glowing cut-out avatars, motto ribbon, Coety floating 3-card showcase & arching wave
2. **Albert Play (`coverReveal`)** — Sticky full-screen landing cover with rising content sheet
3. **Sunshine Coast (`curtainPull`)** — Scroll-driven twin curtain reveal over sunny coastal tones
4. **Berry Burst (`fixedParallax`)** — Coety fixed-backdrop parallax, 3 floating coloured-header cards, arching wave & colourful horizontal highlight bars
5. **Ocean Bubbles (`splitSticky`)** — Sticky split-screen story with floating ocean cards
6. **Pastel Playground (`bentoMosaic`)** — Asymmetric 12-column bento magazine mosaic grid
7. **Rainbow Parade (`stickyDeck`)** — Layered stacking card deck dealing sections on scroll
8. **Bold Blocks (`asymmetricSplit`)** — Alternating 60/40 editorial colour-block bands
9. **Frame Gallery (`overlappingDock`)** — Overlapping 3-card hero dock + polaroid-tilted gallery frames
10. **Bilingual Bounce (`bilingualTracks`)** — EN/CY dual-track staggered layout

## Out of scope

- Persisting HT choice as production default in CMS (manual follow-up after meeting)
- Separate page per variant
- A/B analytics

## Notes

- One homepage implementation; themes swap tokens/patterns only.
- Client island limited to the switcher + theme application helper + interactive hero/carousel.
- Personality extras (motto flow, framed avatars, CSS motion) are shared components driven by variant flags.
