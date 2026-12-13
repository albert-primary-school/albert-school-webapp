# Spec 014 — Neon DB connection smoke test

**Status:** done  
**Owner:** collaborator  
**Plan phase:** 0c  
**Depends on:** Spec 003 (env via `lib/env.ts`); Neon project + `.env.local` / Vercel env already provisioned by humans

## Goal

Prove the app can connect to Neon Postgres using validated env vars, without embedding Payload yet and without leaking connection strings into logs, chat, or git.

## Prerequisites (accounts / env)

- Neon project and database already exist (done).
- Local `.env.local` and Vercel Production already contain `DATABASE_URL` and `DATABASE_URL_POOLED` (done by collaborator).
- No additional third-party accounts required for this spec.

## Acceptance criteria

- [x] `.env.example` documents `DATABASE_URL` and `DATABASE_URL_POOLED` by **name only** (no real values), with a short note that pooled is preferred for the Next.js app on Vercel and non-pooled may be used for migrations/tools.
- [x] `lib/env.ts` validates both variables as non-empty URLs (Zod), remains `server-only`, and is the only module that reads these `process.env` keys for app/scripts that import it.
- [x] A `pnpm db:ping` script (or equivalent under `scripts/`) connects using **`DATABASE_URL_POOLED`**, runs a trivial query (e.g. `SELECT 1` and/or `SELECT current_database()`), exits `0` on success, and prints only safe output (`ok`, database name) — never the connection string or password.
- [x] Script failure exits non-zero with a user-safe message (e.g. “database unreachable”) without dumping the URI.
- [x] `.env*` remains gitignored; no secrets committed; agent/docs must not paste URI values into specs or chat.
- [x] `pnpm typecheck` and `pnpm lint` pass after the change.

## Out of scope

- Payload CMS install or `/admin`
- Schema migrations / collections
- Public HTTP health endpoint or CI job that hits Neon (optional later)
- Cloudflare R2, push, or PWA

## Notes

- Prefer `@neondatabase/serverless` for the ping script if it matches future Vercel serverless use; otherwise `pg` is acceptable for a Node CLI smoke test.
- Do not start Spec 015 until `pnpm db:ping` passes locally.
- Treat `.env.local` as opaque: do not `cat` or read it into agent transcripts.
- Verified locally: `pnpm db:ping` → `ok albert-primary`.
