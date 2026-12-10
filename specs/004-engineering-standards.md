# Spec 004 — Engineering standards for humans and agents

**Status:** done  
**Owner:** collaborator

## Goal

Codify architecture, code quality, and behaviour-driven testing standards so collaborators and AI agents share one source of truth. Durable guidance lives in `.cursor/rules/`; this spec records the acceptance criteria and points to those docs.

## Acceptance criteria

- [x] `.cursor/rules/architecture.mdc` documents App Router layout, folder conventions, and Server vs Client Components (`alwaysApply: true`).
- [x] `.cursor/rules/code-quality.mdc` documents simplicity, pragmatic DRY/SOLID, performance, and scalability (`alwaysApply: true`).
- [x] `.cursor/rules/testing.mdc` requires behaviour-driven tests and forbids implementation-detail testing (globs for test/e2e files).
- [x] `.cursor/rules/security.mdc` mirrors Spec 003 agent/process safety rules (`alwaysApply: true`).
- [x] `AGENTS.md` remains a short index: specs, rules, Next local docs; does not duplicate full standards.
- [x] `docs/ARCHITECTURE.md` mirrors the architecture rule for humans; README links to it.
- [x] Testing conventions name Vitest (unit/component behaviour) and Playwright (journeys); runners are **not** installed until the first real feature (per Spec 002). Documented in `docs/TESTING.md`.
- [x] Accessibility is called out as a baseline (semantic HTML, keyboard, eventual axe in e2e).

## Out of scope

- Installing Vitest, Playwright, or Testing Library
- CI `test` job (add when runners exist)
- Design system / visual language (separate product spec)
- CMS / content model decision (separate product spec)
- Commitlint / conventional commits

## Notes

- Extract shared code after 2–3 real duplications (YAGNI over premature DRY).
- Default to Server Components; `"use client"` only for interactivity.
- Name tests as behaviours (`shows Hello World on home`), not implementation (`calls renderPage`).
- Match existing patterns; do not introduce a second styling/state/data approach without a spec.
