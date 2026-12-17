import { z } from "zod";

/**
 * Shared Zod schema + parse for server env.
 * Prefer importing `env` from `lib/env.ts` in app/server code.
 * Payload config uses this module so the CLI can load without `server-only`.
 *
 * Optional push/cron vars are empty-string-tolerant so builds work before
 * Spec 020 secrets are set; push/cron routes check at runtime.
 *
 * GitHub Actions has no Neon secrets. During CI/`next build` without real
 * DATABASE_* / PAYLOAD_SECRET, we inject non-functional placeholders so the
 * compile can finish. Runtime (Vercel / `.env.local`) must still set real values.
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

/** Placeholders only — not a real database; never use in production runtime. */
const CI_BUILD_PLACEHOLDERS = {
  DATABASE_URL: "postgresql://ci:ci@127.0.0.1:5432/ci",
  DATABASE_URL_POOLED: "postgresql://ci:ci@127.0.0.1:5432/ci",
  PAYLOAD_SECRET: "ci-build-placeholder-secret-min-32-chars",
} as const;

function missingRequiredSecrets(source: NodeJS.ProcessEnv): boolean {
  return (
    !source.DATABASE_URL ||
    !source.DATABASE_URL_POOLED ||
    !source.PAYLOAD_SECRET
  );
}

function allowBuildPlaceholders(source: NodeJS.ProcessEnv): boolean {
  // Only CI / next build collection — never mask missing secrets on Vercel runtime.
  return (
    missingRequiredSecrets(source) &&
    (source.CI === "true" || source.NEXT_PHASE === "phase-production-build")
  );
}

export function readValidatedEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const usePlaceholders = allowBuildPlaceholders(source);

  try {
    return envSchema.parse({
      NODE_ENV: source.NODE_ENV,
      DATABASE_URL: usePlaceholders
        ? CI_BUILD_PLACEHOLDERS.DATABASE_URL
        : source.DATABASE_URL,
      DATABASE_URL_POOLED: usePlaceholders
        ? CI_BUILD_PLACEHOLDERS.DATABASE_URL_POOLED
        : source.DATABASE_URL_POOLED,
      PAYLOAD_SECRET: usePlaceholders
        ? CI_BUILD_PLACEHOLDERS.PAYLOAD_SECRET
        : source.PAYLOAD_SECRET,
      NEXT_PUBLIC_VAPID_PUBLIC_KEY: source.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      VAPID_PRIVATE_KEY: source.VAPID_PRIVATE_KEY,
      VAPID_SUBJECT: source.VAPID_SUBJECT,
      CRON_SECRET: source.CRON_SECRET,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(formatEnvValidationError(error), { cause: error });
    }
    throw error;
  }
}

function formatEnvValidationError(error: z.ZodError): string {
  const paths = error.issues.map((issue) => issue.path.join("."));
  const dbUrlBroken = paths.some(
    (path) => path === "DATABASE_URL" || path === "DATABASE_URL_POOLED",
  );

  if (dbUrlBroken) {
    return (
      "Invalid DATABASE_URL or DATABASE_URL_POOLED: the value is set but is not a valid URL. " +
      "In Vercel → Project → Settings → Environment Variables, paste the full Neon " +
      "`postgres://` or `postgresql://` connection string with no wrapping quotes or extra whitespace. " +
      "GitHub Actions CI can stay green while a bad Vercel env fails the deploy — watch the Vercel " +
      "commit check / failed-deploy notification, not only CI."
    );
  }

  return `Invalid server environment (${paths.filter(Boolean).join(", ") || "unknown fields"}).`;
}

export function hasVapidConfig(env: Env): boolean {
  return Boolean(
    env.NEXT_PUBLIC_VAPID_PUBLIC_KEY &&
    env.VAPID_PRIVATE_KEY &&
    env.VAPID_SUBJECT,
  );
}

export function isCiBuildPlaceholderDb(env: Env = readValidatedEnv()): boolean {
  return env.DATABASE_URL_POOLED === CI_BUILD_PLACEHOLDERS.DATABASE_URL_POOLED;
}
