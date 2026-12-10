# Testing

Conventions for humans and agents. Cursor rule: [`.cursor/rules/testing.mdc`](../.cursor/rules/testing.mdc).

## Principles

- Test **observable behaviour**: copy users see, navigation, form outcomes, API contracts.
- Name tests as behaviours (`shows Hello World on home`), not implementation (`calls renderPage`).
- Do not assert private helpers, internal state, CSS class names, or mock call counts unless that call is the public contract.
- Prefer semantic HTML and keyboard access; add axe (or equivalent) checks in Playwright when e2e exists.

## Planned stack (not installed yet)

| Layer                      | Tool                               | When                              |
| -------------------------- | ---------------------------------- | --------------------------------- |
| Unit / component behaviour | Vitest + Testing Library           | First real feature                |
| User journeys              | Playwright under `e2e/`            | First real feature                |
| CI                         | `pnpm test` / `pnpm test:e2e` jobs | Same change as installing runners |

Do not add Jest or a second E2E framework without a spec.

## Suggested scripts (add with runners)

```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test"
}
```

Until those exist, CI covers lint, typecheck, format, audit, secret scan, and build only.
