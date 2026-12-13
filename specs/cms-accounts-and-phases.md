# CMS workstream — accounts & phase → spec map

**Status:** proposed  
**Owner:** collaborator  
**Related:** Specs 014–021; handoff `albert-primary-handoff.md` (product intent only — stack/layout follow this repo)

## Can we bootstrap CMS now?

**Yes.** Neon + Vercel + a generated `PAYLOAD_SECRET` are enough to complete Specs **014–015** (DB smoke test + embedded Payload `/admin` + staff login).

No headmaster email, no R2, no Resend, and no push vendor are required to get staff CMS running.

## Accounts / secrets checklist

| Item                   | Needed for            | Status / action                                             |
| ---------------------- | --------------------- | ----------------------------------------------------------- |
| Neon Postgres          | 014+                  | Done (`DATABASE_URL`, `DATABASE_URL_POOLED` local + Vercel) |
| Vercel project env     | Production            | Done for DB; add more secrets as later specs land           |
| `PAYLOAD_SECRET`       | 015                   | Generate locally — **no account**                           |
| Cloudflare R2          | 016 (uploads)         | **Create when starting Spec 016**                           |
| VAPID keys             | 020                   | Generate locally — **no account**                           |
| `CRON_SECRET`          | 020                   | Generate locally — **no account**                           |
| Resend                 | Optional contact form | Only if product wants office email from the site            |
| Cloudflare DNS / proxy | Optional hardening    | Nice-to-have, not CMS-blocking                              |
| Parent accounts        | —                     | **Never** (privacy rule)                                    |

## Phase → spec

| Phase                       | Spec                                                                   |
| --------------------------- | ---------------------------------------------------------------------- |
| 0c DB smoke test            | [014-neon-db-smoke-test.md](./014-neon-db-smoke-test.md)               |
| 1 Payload foundation        | [015-payload-cms-foundation.md](./015-payload-cms-foundation.md)       |
| 2 Collections + R2          | [016-cms-collections-and-media.md](./016-cms-collections-and-media.md) |
| 3 Calendar + `.ics`         | [017-class-calendar-and-ics.md](./017-class-calendar-and-ics.md)       |
| 4 CMS-backed public content | [018-cms-backed-public-content.md](./018-cms-backed-public-content.md) |
| 5 PWA shell                 | [019-pwa-install-shell.md](./019-pwa-install-shell.md)                 |
| 6 Web Push + cron           | [020-web-push-and-reminders.md](./020-web-push-and-reminders.md)       |
| 7 Hardening / launch        | [021-cms-hardening-and-launch.md](./021-cms-hardening-and-launch.md)   |

## Cross-cutting decisions (locked)

- English only for now (no Welsh).
- Stick to this repo’s App Router layout, Panda + React Aria, themes, and `lib/env.ts` secrets pattern.
- Embed Payload in this app (single deploy).
- CMS replaces static `lib/content/*` over time (Spec 018), not a big-bang rewrite.
