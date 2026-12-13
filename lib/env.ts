import "server-only";

import { z } from "zod";

/**
 * Validated server environment. Add new variables here (and to `.env.example`)
 * instead of reading `process.env` in feature code.
 */
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  /** Direct (non-pooled) Neon URL — migrations and admin tools. */
  DATABASE_URL: z.string().url(),
  /** Pooled Neon URL — preferred for the Next.js app on Vercel. */
  DATABASE_URL_POOLED: z.string().url(),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_URL_POOLED: process.env.DATABASE_URL_POOLED,
});
