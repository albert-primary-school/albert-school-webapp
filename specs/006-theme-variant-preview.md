# Spec 006 — Theme variant preview (head-teacher review)

**Status:** done  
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

1. **Coety Classic** — indigo + rainbow pills; motto ribbon; soft wave
2. **Albert Play** — bright school green + lime/orange bounce
3. **Sunshine Coast** — sky / yellow / coral; running gradient
4. **Berry Burst** — magenta / red / lime; carousel-forward
5. **Ocean Bubbles** — teal / aqua / coral
6. **Pastel Playground** — soft pastels, oversized radii, calm motion
7. **Rainbow Parade** — max multi-hue frames + running gradient
8. **Bold Blocks** — saturated colour blocks (Coety card energy)
9. **Frame Gallery** — thick multi-colour frames + carousel
10. **Bilingual Bounce** — EN/CY equal columns; playful pills

## Out of scope

- Persisting HT choice as production default in CMS (manual follow-up after meeting)
- Separate page per variant
- A/B analytics

## Notes

- One homepage implementation; themes swap tokens/patterns only.
- Client island limited to the switcher + theme application helper + interactive hero/carousel.
- Personality extras (motto flow, framed avatars, CSS motion) are shared components driven by variant flags.
