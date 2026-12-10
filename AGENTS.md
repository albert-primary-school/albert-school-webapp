## Project specs

Read and follow requirements in [`specs/`](specs/) before adding features. New work should reference or add a numbered spec there.

## Agent rules and standards

Durable guidance lives in [`.cursor/rules/`](.cursor/rules/):

| Rule               | Topic                                 |
| ------------------ | ------------------------------------- |
| `architecture.mdc` | App Router, folders, Server vs Client |
| `code-quality.mdc` | Simplicity, DRY/SOLID, performance    |
| `testing.mdc`      | Behaviour-driven tests                |
| `security.mdc`     | Env, secrets, headers, PII            |

Human architecture overview: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Design system: [`docs/design-system.md`](docs/design-system.md). OLD site archive: [`docs/albert-site-inventory.md`](docs/albert-site-inventory.md). Engineering standards: [`specs/004-engineering-standards.md`](specs/004-engineering-standards.md). Security harness: [`specs/003-security-harness.md`](specs/003-security-harness.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
