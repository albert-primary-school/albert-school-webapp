import "server-only";

import { readValidatedEnv } from "./env-values";

/**
 * Validated server environment. Add new variables in `lib/env-values.ts`
 * (and `.env.example`) instead of reading `process.env` in feature code.
 */
export const env = readValidatedEnv();
