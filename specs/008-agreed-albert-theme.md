# Spec 008 — Agreed Albert theme & variant cleanup

**Status:** done  
**Owner:** collaborator

## Goal

Lock the application to the head teacher's approved look — **Coety layout & typography** (`coetyShowcase` layout, `Caveat` display + `Nunito` body) combined with the **Albert colour palette** (`#148A3C` brand green, `#0F5C2C` dark green utility, `#FFB703` amber, `#F36C21` orange, green-tinted surfaces) — and remove the multi-theme preview toolbar (`VariantSwitcher`) and 9 unused variants.

## Acceptance criteria

- [x] `specs/006-theme-variant-preview.md` marked `superseded`.
- [x] `:root` CSS variables in `app/globals.css` define the single agreed Albert palette + `Caveat`/`Nunito` typography.
- [x] `app/layout.tsx` loads only `Caveat` and `Nunito` and no longer wraps the app in `ThemeShell`.
- [x] `VariantSwitcher`, `ThemeProvider`, `ThemeShell`, `lib/theme/variants.ts`, and `lib/theme/apply-variant.ts` are removed.
- [x] `HomeLayout` renders only the agreed `coetyShowcase` section order; static sections (`HomeLayout`, `Mission`, `Updates`, `FramedMedia`) become Server Components.
- [x] `docs/design-system.md` and `app/design-system/page.tsx` reflect the locked single theme.
- [x] `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.

## Out of scope

- Top running news ticker & social icons (Spec 009)
- Hero kids carousel & Coety curved overlay banner (Spec 010)
- Additional static and CMS-ready pages (Specs 011–012)
