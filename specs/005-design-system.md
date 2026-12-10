# Spec 005 — Design system (Panda CSS + React Aria)

**Status:** done  
**Owner:** collaborator

## Goal

Introduce a token-based design system for the Albert School webapp using **Panda CSS** and **React Aria Components**, with UX primitives living under `components/` and theme logic under `lib/theme/`. This supersedes CSS-Modules-only for **new** UI (existing Hello World modules may be removed when the homepage ships).

## Acceptance criteria

- [ ] `panda.config.ts` defines raw → semantic → component tokens and mobile-first breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536).
- [ ] Albert brand defaults: forest green primary, gold secondary, neutrals; category accent colours available for nav sections.
- [ ] Primitives under `components/ui/`: Button, Card, Input (TextField), LinkButton — styled via Panda recipes; behaviour via React Aria where interactive.
- [ ] Layout primitives under `components/layout/`: Container, Section (and related chrome as needed).
- [ ] Pages under `app/` compose components; they do not hard-code hex colours or one-off breakpoints.
- [ ] No `src/` tree; follow `docs/ARCHITECTURE.md` folder rules.
- [ ] Kitchen-sink preview at `/design-system` showing primitives (Storybook optional later).
- [ ] `docs/design-system.md` documents tokens, breakpoints, and import rules.
- [ ] Architecture docs/rules updated to allow Panda + RAC for UI (second styling approach authorised by this spec).

## Out of scope

- Full Storybook install (deferred; `/design-system` satisfies preview for v1)
- CMS / content model
- Dark mode product requirement
- Rebuilding all inner IA pages

## Notes

- Default to Server Components; `"use client"` only for React Aria interactive widgets and theme switcher.
- XL/2xl: constrain content max-width so ultra-wide screens remain readable; heroes may stay full-bleed.
