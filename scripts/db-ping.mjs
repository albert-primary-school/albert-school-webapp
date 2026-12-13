#!/usr/bin/env node
/**
 * Smoke-test Neon connectivity via DATABASE_URL_POOLED.
 * Prints only safe status (never the connection string).
 *
 * Usage: pnpm db:ping
 */
import { neon } from "@neondatabase/serverless";
import { z } from "zod";

const schema = z.object({
  DATABASE_URL_POOLED: z.string().url(),
});

const parsed = schema.safeParse({
  DATABASE_URL_POOLED: process.env.DATABASE_URL_POOLED,
});

if (!parsed.success) {
  console.error(
    "database unreachable: DATABASE_URL_POOLED is missing or invalid",
  );
  process.exit(1);
}

try {
  const sql = neon(parsed.data.DATABASE_URL_POOLED);
  const rows = await sql`SELECT current_database() AS name`;
  const name = rows[0]?.name;

  if (!name) {
    console.error("database unreachable: empty response");
    process.exit(1);
  }

  console.log(`ok ${name}`);
  process.exit(0);
} catch {
  console.error("database unreachable");
  process.exit(1);
}
