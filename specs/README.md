# Specs

This folder holds product and engineering specifications for the Albert School webapp.

## Naming

Use a zero-padded number and a short kebab-case slug:

```text
NNN-short-description.md
```

Examples: `001-hello-world-scaffold.md`, `002-homepage-content.md`.

## Rules

- Every new feature should have a spec before (or with) implementation.
- Specs live in git on this repo so collaborators and future work stay aligned.
- Keep each spec focused: goal, acceptance criteria, and out of scope.
- Do not delete completed specs; mark status as done and leave them as history.

## Status values

Use one of: `proposed`, `in-progress`, `done`, `superseded`.

## CMS workstream (Specs 014–021)

Accounts checklist and phase → spec map: [`cms-accounts-and-phases.md`](./cms-accounts-and-phases.md).

| Spec                                      | Topic                     |
| ----------------------------------------- | ------------------------- |
| [014](./014-neon-db-smoke-test.md)        | Neon DB smoke test        |
| [015](./015-payload-cms-foundation.md)    | Embedded Payload `/admin` |
| [016](./016-cms-collections-and-media.md) | Collections + R2 media    |
| [017](./017-class-calendar-and-ics.md)    | Class calendar + `.ics`   |
| [018](./018-cms-backed-public-content.md) | CMS-backed public content |
| [019](./019-pwa-install-shell.md)         | PWA install shell         |
| [020](./020-web-push-and-reminders.md)    | Web Push + cron reminders |
| [021](./021-cms-hardening-and-launch.md)  | Hardening & launch        |

## CI reliability

| Spec                                         | Topic                                         |
| -------------------------------------------- | --------------------------------------------- |
| [022](./022-ci-secret-scan-and-typecheck.md) | Fix gitleaks install + Panda before typecheck |

## Homepage

| Spec                              | Topic                             |
| --------------------------------- | --------------------------------- |
| [023](./023-cms-hero-carousel.md) | CMS hero carousel show / hide     |
| [024](./024-r2-upload-storage.md) | R2 for carousel, media, documents |

## Admin

| Spec                                 | Topic                                           |
| ------------------------------------ | ----------------------------------------------- |
| [025](./025-admin-login-redirect.md) | Payload `/admin` login redirect without refresh |
