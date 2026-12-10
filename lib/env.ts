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
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
});
