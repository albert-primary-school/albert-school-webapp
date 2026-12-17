import { z } from "zod";

/**
 * Shared Zod schema + parse for server env.
 * Prefer importing `env` from `lib/env.ts` in app/server code.
 * Payload config uses this module so the CLI can load without `server-only`.
 *
 * Optional push/cron vars are empty-string-tolerant so builds work before
 * Spec 020 secrets are set; push/cron routes check at runtime.
 */
export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  /** Direct (non-pooled) Neon URL — migrations and admin tools. */
  DATABASE_URL: z.string().url(),
  /** Pooled Neon URL — preferred for the Next.js app on Vercel. */
  DATABASE_URL_POOLED: z.string().url(),
  /** Payload CMS encryption/signing secret (set in .env.local / Vercel). */
  PAYLOAD_SECRET: z.string().min(32),
  /** Web Push VAPID public key (also exposed as NEXT_PUBLIC_ for the browser). */
  NEXT_PUBLIC_VAPID_PUBLIC_KEY: z.string().optional().default(""),
  VAPID_PRIVATE_KEY: z.string().optional().default(""),
  /** mailto: or https: contact for VAPID subject. */
  VAPID_SUBJECT: z.string().optional().default(""),
  /** Bearer token for /api/cron/reminders. */
  CRON_SECRET: z.string().optional().default(""),
});

export type Env = z.infer<typeof envSchema>;

export function readValidatedEnv(source: NodeJS.ProcessEnv = process.env): Env {
  return envSchema.parse({
    NODE_ENV: source.NODE_ENV,
    DATABASE_URL: source.DATABASE_URL,
    DATABASE_URL_POOLED: source.DATABASE_URL_POOLED,
    PAYLOAD_SECRET: source.PAYLOAD_SECRET,
    NEXT_PUBLIC_VAPID_PUBLIC_KEY: source.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    VAPID_PRIVATE_KEY: source.VAPID_PRIVATE_KEY,
    VAPID_SUBJECT: source.VAPID_SUBJECT,
    CRON_SECRET: source.CRON_SECRET,
  });
}

export function hasVapidConfig(env: Env): boolean {
  return Boolean(
    env.NEXT_PUBLIC_VAPID_PUBLIC_KEY &&
    env.VAPID_PRIVATE_KEY &&
    env.VAPID_SUBJECT,
  );
}
