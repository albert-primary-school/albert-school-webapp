# Spec 007 — Static homepage (Albert content)

**Status:** done  
**Owner:** collaborator

## Goal

Replace the Hello World smoke page with a **static, mobile-first homepage** using content from `docs/albert-site-inventory.md` / `lib/content/home.ts`, themed via Specs 005–006.

## Acceptance criteria

- [ ] `/` renders the homepage sections: utility bar, nav, brand lockup, hero, mission, information board, updates, quick links, footer.
- [ ] Copy sourced from `lib/content/home.ts` (aligned with inventory).
- [ ] Consumes design-system components; respects active theme variant.
- [ ] Mobile-first: usable at ~360px; scales through `xl`/`2xl` with constrained content width on large screens.
- [ ] Nav links point at future Albert paths (placeholders OK if pages do not exist yet).
- [ ] Accessibility baseline: semantic landmarks, keyboard-reachable controls, visible focus.
- [ ] Hello World-only UI removed from `/`.

## Out of scope

- CMS, live calendar, attendance widget
- Contact form backend
- ParentPay embed
- Full IA page implementations (Curriculum, ALN, etc.)

## Preview extras (HT review)

- Simple CSS/React hero carousel allowed for theme preview (decorative gradients + illustrated avatar placeholders — no real student photos).
- Coety-style motto ribbon / framed placeholder gallery permitted for the meeting preview.

## Notes

- Prefer Server Components for section composition; client only where required (nav drawer, variant switcher).
- Safeguarding links (CEOP, Right to be Safe) must remain easy to find in the footer or safety area.
