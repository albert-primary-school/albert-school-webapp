# Spec 022 — CI secret scan and typecheck reliability

**Status:** in-progress  
**Owner:** collaborator  
**Depends on:** Spec 002 (CI check job), Spec 003 (gitleaks secret scan), Spec 005 (Panda `styled-system`)

## Goal

Make the existing GitHub Actions CI workflow reliably green on `main` and PRs by fixing two pre-existing setup bugs: gitleaks never installs (invalid `curl` flags), and typecheck runs before Panda generates gitignored `styled-system` output. Quality & Accessibility Audits should run again once `check` passes.

## Problem (observed)

On push to `main` (e.g. Spec 014 / Spec 015 runs), CI fails every time:

| Job                            | Symptom                                                                                                                                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Secret scan                    | Install gitleaks fails: `curl: option -sSFL: is badly used here` then `tar` exits 2. Scan never runs.                                                                                                                          |
| check                          | `pnpm typecheck` fails with many `Cannot find module '@/styled-system/css'` (and recipes) errors; also `Cannot find name 'LayoutProps'` in the frontend root layout. Format / audit / build steps are skipped after typecheck. |
| Quality & Accessibility Audits | Skipped because `needs: check`.                                                                                                                                                                                                |

Root causes:

1. In `.github/workflows/ci.yml`, Install gitleaks uses `curl -sSFL`. Uppercase `F` is `--form` and requires an argument; the intended flags are `-sSfL` (silent, show errors, fail on HTTP error, follow redirects).
2. `styled-system/` is gitignored and produced by `pnpm panda` (`predev` / `prebuild` only). The `check` job never runs Panda before `pnpm typecheck`.
3. `app/(frontend)/layout.tsx` uses Next-generated `LayoutProps<"/"`, which is unavailable when `tsc` runs before Next typegen/build.

Node 20 deprecation annotations on Actions v4 are warnings only and are out of scope here (Dependabot PRs already open).

## Acceptance criteria

- [x] Secret scan Install gitleaks uses `curl -sSfL` (or equivalent correct flags) so gitleaks installs and `gitleaks detect` runs on push/PR to `main`.
- [x] The `check` job runs `pnpm panda` after `pnpm install` and before lint/typecheck so `@/styled-system/*` modules exist for `tsc`.
- [x] Frontend root layout props do not depend on Next-generated `LayoutProps`; use an explicit `{ children: React.ReactNode }` (or equivalent) so typecheck does not require a prior `next build` / typegen.
- [x] Locally: `pnpm panda`, `pnpm typecheck`, and `pnpm lint` pass after the change.
- [x] Spec 003’s intent is preserved: secret scan still uses the free gitleaks CLI (no `GITLEAKS_LICENSE` required).
- [ ] Spec marked `done` when CI on the fixing commit/PR is green for Secret scan and check (audits may still fail for unrelated reasons; they must at least start).

## Out of scope

- Bumping `actions/checkout`, `actions/setup-node`, or `pnpm/action-setup` (Dependabot).
- Changing audit job thresholds, Playwright, or Lighthouse config (Spec 013).
- Committing generated `styled-system/` to git.
- Switching to `gitleaks/gitleaks-action` or adding a Gitleaks license.
- Branch protection / required checks in GitHub UI.

## Implementation notes

- Touched `.github/workflows/ci.yml` and `app/(frontend)/layout.tsx` for the fix; documented in this spec.
- Explicit `pnpm panda` in the audit job is unnecessary because `prebuild` already runs Panda before `pnpm build`.
- Do not weaken secret-scan coverage or skip typecheck to “make CI green.”
- Follow-up after Spec 022 landed: CI `pnpm audit --prod --audit-level=high` failed on transitive `dompurify@3.4.17` via `@payloadcms/ui` → Monaco (`GHSA-hrxw-jjj6-2g2j`). Pin with `pnpm.overrides.dompurify` to `>=3.5.1` until Payload/Monaco ships a patched range.
