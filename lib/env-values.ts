import { z } from "zod";

/**
 * Shared Zod schema + parse for server env.
 * Prefer importing `env` from `lib/env.ts` in app/server code.
 * Payload config uses this module so the CLI can load without `server-only`.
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
});

export type Env = z.infer<typeof envSchema>;

export function readValidatedEnv(source: NodeJS.ProcessEnv = process.env): Env {
  return envSchema.parse({
    NODE_ENV: source.NODE_ENV,
    DATABASE_URL: source.DATABASE_URL,
    DATABASE_URL_POOLED: source.DATABASE_URL_POOLED,
    PAYLOAD_SECRET: source.PAYLOAD_SECRET,
  });
}
