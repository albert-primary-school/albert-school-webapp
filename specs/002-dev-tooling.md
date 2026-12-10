# Spec 002 — Dev tooling bootstrap

**Status:** done  
**Owner:** collaborator

## Goal

Establish a modern developer toolchain for the Albert School webapp while the codebase is still a Hello World scaffold: package manager, linting, formatting, pre-commit checks, and CI.

## Acceptance criteria

- [x] Project uses **pnpm** (`packageManager` field + `pnpm-lock.yaml`; no `package-lock.json`).
- [x] Node version is pinned via `.nvmrc` (22) and `engines.node` (`>=20.9.0`).
- [x] ESLint remains configured with `eslint-config-next`; Prettier formats code; `eslint-config-prettier` disables conflicting style rules.
- [x] Scripts exist: `lint`, `typecheck`, `format`, `format:check`.
- [x] Pre-commit runs **lint-staged** via **husky** (ESLint + Prettier on staged files).
- [x] GitHub Actions CI on `main` push/PR runs lint, typecheck, format check, and build.
- [x] README documents pnpm-based development commands.

## Out of scope

- Unit/E2E test runners (add with first real feature)
- Commitlint / conventional-commit enforcement
- Biome (avoid dual lint engines while Next centers on ESLint)
- Monorepo / Turborepo tooling

## Notes

- Vercel auto-detects `pnpm-lock.yaml`.
- Full `next build` runs in CI, not on every commit.
