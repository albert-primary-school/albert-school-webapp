# albert-school-webapp

Web application to host school website and associated functionality.

## Specs

Product and engineering requirements live in [`specs/`](specs/). Start with [`specs/README.md`](specs/README.md) before adding features.

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and Cursor rules under [`.cursor/rules/`](.cursor/rules/).

Design system: [`docs/design-system.md`](docs/design-system.md). OLD site archive: [`docs/albert-site-inventory.md`](docs/albert-site-inventory.md). Homepage map: [`docs/homepage-v1.md`](docs/homepage-v1.md).

### Theme preview (head teacher)

`pnpm dev` then open [http://localhost:3000](http://localhost:3000). Use the sticky variant bar (or `?variant=coety-classic`). Kitchen sink: [/design-system](http://localhost:3000/design-system). Hide the bar later with `NEXT_PUBLIC_SHOW_VARIANT_SWITCHER=false`.

## Prerequisites

- Node.js 22+ (see [`.nvmrc`](.nvmrc); minimum `>=20.9.0`)
- [pnpm](https://pnpm.io/) 10 (via Corepack: `corepack enable`)

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script              | Purpose                           |
| ------------------- | --------------------------------- |
| `pnpm dev`          | Start Next.js dev server          |
| `pnpm build`        | Production build                  |
| `pnpm start`        | Serve production build            |
| `pnpm lint`         | Run ESLint                        |
| `pnpm typecheck`    | TypeScript check (`tsc --noEmit`) |
| `pnpm format`       | Format with Prettier              |
| `pnpm format:check` | Check Prettier formatting         |
| `pnpm panda`        | Generate Panda `styled-system/`   |

Pre-commit hooks run lint-staged (ESLint + Prettier on staged files). CI on `main` also runs lint, typecheck, format check, production dependency audit, secret scan, and build.

## Environment

Copy [`.env.example`](.env.example) to `.env.local` when you need local variables. App code must read env through [`lib/env.ts`](lib/env.ts). Production secrets belong in the Vercel project settings—never commit them.

## Testing

Behaviour-driven conventions: [`docs/TESTING.md`](docs/TESTING.md) and [`.cursor/rules/testing.mdc`](.cursor/rules/testing.mdc). Vitest and Playwright are not installed yet; add them with the first real feature (Specs 002 / 004).

## Security

See [`specs/003-security-harness.md`](specs/003-security-harness.md). Manual follow-up: enable GitHub branch protection on `main` (require CI, disallow direct pushes).
