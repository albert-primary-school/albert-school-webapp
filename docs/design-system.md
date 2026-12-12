# Design system

Authorised by [Spec 005](../specs/005-design-system.md). Locked theme: [Spec 008](../specs/008-agreed-albert-theme.md) (superseding [Spec 006](../specs/006-theme-variant-preview.md)).

## Stack

- **Panda CSS** — tokens, recipes, utilities (`panda.config.ts`, generated `styled-system/`)
- **React Aria Components** — accessible Button / TextField behaviour
- **CSS variables** — semantic tokens defined in `app/globals.css`

Run `pnpm panda` (or rely on `predev` / `prebuild`) so `styled-system/` stays generated. That folder is gitignored.

## Layers

| Path                 | Role                                                    |
| -------------------- | ------------------------------------------------------- |
| `panda.config.ts`    | Raw + semantic tokens, breakpoints, recipes             |
| `app/globals.css`    | Agreed Albert CSS variables and motion keyframes        |
| `components/ui/`     | Button, Card, Input, LinkButton                         |
| `components/layout/` | Container, Section, SiteHeader, SiteFooter, WaveDivider |
| `components/home/`   | Homepage sections                                       |
| `app/`               | Thin route composition only                             |
| `app/design-system/` | Kitchen-sink preview of primitives                      |

Do not put hex colours or ad-hoc breakpoints in `app/` pages.

## Breakpoints (mobile-first)

`sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536

Content max-width ~72rem (`Container`). Heroes may stay full-bleed.

## Semantic colours (Agreed Albert Palette)

Defined in `app/globals.css` `:root` and mapped in `panda.config.ts`:

- Brand green: `--color-brand` (`#128038`, WCAG AA with white), dark green utility bar: `--color-utility` (`#0F5C2C`)
- Secondary amber: `--color-secondary` (`#FFB703`), accent orange: `--color-accent` (`#F36C21`)
- Surfaces: `--color-surface` (`#FFFFFF`), `--color-surface-muted` (`#EAF7EE`), `--color-header-bg` (`#E2F6E8`)
- Navigation colour blocks: `--color-nav-1`…`--color-nav-6`

## Typography

- Display: **Caveat** (`--font-display-hand` via `--font-display`)
- Body: **Nunito** (`--font-body`)
- Motion: CSS keyframes in `app/globals.css` (no animation libraries; respects `prefers-reduced-motion`)
