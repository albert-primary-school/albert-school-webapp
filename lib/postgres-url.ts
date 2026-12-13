/**
 * Neon (and many hosts) ship `sslmode=require`. Current `pg` treats that as
 * `verify-full` but emits a SECURITY WARNING that Next surfaces as an error
 * overlay. Spell the current (stronger) behaviour explicitly.
 *
 * Does not log or return secrets beyond rewriting the query string.
 */
export function withExplicitPgSslMode(connectionString: string): string {
  const url = new URL(connectionString);
  if (url.searchParams.get("uselibpqcompat") === "true") {
    return connectionString;
  }

  const mode = url.searchParams.get("sslmode");
  if (
    mode === null ||
    mode === "prefer" ||
    mode === "require" ||
    mode === "verify-ca"
  ) {
    url.searchParams.set("sslmode", "verify-full");
  }

  return url.toString();
}
