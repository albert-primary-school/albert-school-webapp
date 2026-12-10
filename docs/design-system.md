# Design system

Authorised by [Spec 005](../specs/005-design-system.md). Theme variants: [Spec 006](../specs/006-theme-variant-preview.md).

## Stack

- **Panda CSS** — tokens, recipes, utilities (`panda.config.ts`, generated `styled-system/`)
- **React Aria Components** — accessible Button / TextField behaviour
- **CSS variables** — runtime theme switching for the 10 head-teacher variants

Run `pnpm panda` (or rely on `predev` / `prebuild`) so `styled-system/` stays generated. That folder is gitignored.

## Layers

| Path                         | Role                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `panda.config.ts`            | Raw + semantic tokens, breakpoints, recipes                                          |
| `lib/theme/variants.ts`      | Ten named variants (palette + pattern flags)                                         |
| `lib/theme/apply-variant.ts` | Applies CSS vars / `data-*` on `<html>`                                              |
| `components/ui/`             | Button, Card, Input, LinkButton                                                      |
| `components/layout/`         | Container, Section, SiteHeader, SiteFooter, WaveDivider, ThemeShell, VariantSwitcher |
| `components/home/`           | Homepage sections                                                                    |
| `app/`                       | Thin route composition only                                                          |
| `app/design-system/`         | Kitchen-sink preview of primitives                                                   |

Do not put hex colours or ad-hoc breakpoints in `app/` pages.

## Breakpoints (mobile-first)

`sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536

Content max-width ~72rem (`Container`). Heroes may stay full-bleed.

## Semantic colours

Driven by CSS variables, e.g. `--color-brand`, `--color-secondary`, `--color-surface`, `--color-ink`, `--color-nav-1`…`6`.

Panda maps these to tokens (`brand`, `secondary`, `bg`, `button.solid.bg`, …).

## Variant switcher

Sticky bar on the homepage (Specs 006). Controlled by `NEXT_PUBLIC_SHOW_VARIANT_SWITCHER` (hide with `false`). Selection syncs to `?variant=<id>` and `localStorage`.

## Typography

- Display: Fredoka / Nunito / Caveat via `--font-display` (switched per variant `fontPair`)
- Body: Nunito (`--font-body`)
- Motion: CSS keyframes in `app/globals.css` (no animation libraries)
