#!/usr/bin/env node
/**
 * Static design-token audit for `app/` and `components/`.
 * Reports raw hex colors and inline `style={{ ... }}` usage that may bypass Panda CSS tokens.
 *
 * Usage:
 *   node scripts/audit-tokens.mjs          # report only (exit 0)
 *   node scripts/audit-tokens.mjs --strict # exit 1 if any findings exist
 */
import fs from "node:fs";
import path from "node:path";

const ROOTS = ["app", "components"];
const EXTENSIONS = new Set([".ts", ".tsx"]);
const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const INLINE_STYLE_RE = /\bstyle=\{\{/g;

const strict = process.argv.includes("--strict");
const findings = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      scanFile(fullPath);
    }
  }
}

function scanFile(filePath) {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

    const hexMatches = line.match(HEX_COLOR_RE);
    if (hexMatches) {
      findings.push({
        file: filePath,
        line: index + 1,
        type: "raw-hex-color",
        detail: hexMatches.join(", "),
      });
    }

    if (INLINE_STYLE_RE.test(line)) {
      findings.push({
        file: filePath,
        line: index + 1,
        type: "inline-style",
        detail: trimmed.slice(0, 80),
      });
      INLINE_STYLE_RE.lastIndex = 0;
    }
  });
}

for (const root of ROOTS) {
  walk(root);
}

if (findings.length === 0) {
  console.log("Token audit: 0 raw hex colors or inline style overrides found.");
  process.exit(0);
}

console.log(
  `Token audit: found ${findings.length} potential non-token style(s):`,
);
for (const f of findings) {
  console.log(`  - ${f.file}:${f.line} [${f.type}] ${f.detail}`);
}

if (strict) {
  process.exit(1);
}
