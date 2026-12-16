#!/usr/bin/env node
/**
 * Architectural guards that run in CI. SYS-001.
 *
 * 1. BOUNDARY — the `ledger` module imports no other domain module.
 *    architecture.md §1.2: "ledger depends on no other domain module.
 *    Everything posts into it through one narrow interface."
 *
 * 2. MONEY — no floating-point arithmetic in ledger source.
 *    architecture.md §4.2: money is integer minor units. A float in money
 *    code is one of the classic causes of the reconciliation failure this
 *    system exists to prevent.
 *
 * 3. PROSE — no display sentence in `@dabba/contracts`.
 *    D-25: the server sends a code and its data; the client owns every word
 *    the user reads. A sentence composed on the server cannot be translated,
 *    cannot be replaced by an icon, and cannot be read aloud in a language
 *    the server did not know about.
 *
 * None of these is a convention anyone has to remember.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const MODULES_DIR = join(ROOT, "apps/api/src/modules");
const LEDGER_DIR = join(MODULES_DIR, "ledger");
const CONTRACTS_DIR = join(ROOT, "packages/contracts/src");

const MODULES = [
  "identity",
  "catalog",
  "subscription",
  "capacity",
  "fulfilment",
  "delivery",
  "marketplace",
  "payments",
  "notifications",
  "ops",
];

const MONEY_PATTERNS = [
  [/\bparseFloat\s*\(/, "parseFloat"],
  [/\.toFixed\s*\(/, ".toFixed()"],
  [/(?<![\w.])\d+\.\d+(?![\w.])/, "a decimal literal"],
];

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const out = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".ts")) out.push(p);
  }
  return out;
}

/**
 * Three or more words, starting with a letter: a sentence rather than an
 * identifier. `BOX_LATE` and `@dabba/contracts` pass; "Your lunch is late"
 * does not.
 */
const PROSE = /^[A-Za-z][^\s]*(?:\s+[^\s]+){2,}$/;

const violations = [];

for (const file of await walk(LEDGER_DIR)) {
  const src = await readFile(file, "utf8");
  const rel = relative(ROOT, file);

  src.split("\n").forEach((line, i) => {
    const at = `${rel}:${i + 1}`;

    for (const mod of MODULES) {
      // Matches both "src/modules/<mod>/..." and a relative "../<mod>/...".
      // The relative form is the one a developer actually writes by accident.
      const re = new RegExp(
        `from\\s+["'](?:[^"']*modules/${mod}(?=[/"'])|\\.\\.?/${mod}(?=[/"']))`,
      );
      if (re.test(line)) {
        violations.push(`${at}  BOUNDARY  ledger must not import "${mod}"`);
      }
    }

    if (line.trim().startsWith("*") || line.trim().startsWith("//")) return;
    // Strip string literals first: `parseAmount("93.33")` writes money the way
    // a human says it, and the decimal lives in text, not in arithmetic.
    const code = line.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
    for (const [re, label] of MONEY_PATTERNS) {
      if (re.test(code)) {
        violations.push(`${at}  MONEY  ${label} — money is integer minor units`);
      }
    }
  });
}

// 3. PROSE — contracts carry codes, not sentences.
for (const file of await walk(CONTRACTS_DIR)) {
  // Test names are prose, and no user ever reads one. The rule is about what
  // crosses the wire.
  if (file.endsWith(".test.ts")) continue;

  const src = await readFile(file, "utf8");
  const rel = relative(ROOT, file);

  src.split("\n").forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("*") || trimmed.startsWith("//") || trimmed.startsWith("/*")) return;
    for (const m of line.matchAll(/"([^"]*)"|'([^']*)'/g)) {
      const literal = m[1] ?? m[2] ?? "";
      if (PROSE.test(literal)) {
        violations.push(
          `${rel}:${i + 1}  PROSE  "${literal}" — contracts carry codes, not sentences (D-25)`,
        );
      }
    }
  });
}

if (violations.length > 0) {
  console.error("Architectural guard failed:\n");
  for (const v of violations) console.error(`  ${v}`);
  console.error(`\n${violations.length} violation(s). See apps/api/src/modules/README.md`);
  process.exit(1);
}

console.log(
  "Architectural guards passed: ledger boundary clean, no float money, no prose in contracts.",
);
