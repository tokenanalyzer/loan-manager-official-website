#!/usr/bin/env node
/**
 * CI guard. A build fails if customer-facing copy contains a banned claim.
 * Loan Manager does not approve, price or guarantee anything.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const BANNED = [
  /\bguarantee(d|s)?\b/i,
  /\bpre-?approved\b/i,
  /\binstant (loan|approval|money|cash)\b/i,
  /\blowest (interest )?rate/i,
  /\b100% (approval|guaranteed|customer focused)\b/i,
  /\bassured (loan|approval)\b/i,
  /\bno documents required\b/i,
  /\bbad cibil\b/i,
];

const ALLOW = /\/\*\s*claims-ok\s*\*\//;
const ROOTS = ["app", "components", "content"];
const EXT = new Set([".tsx", ".ts", ".mdx", ".md", ".json"]);

let failures = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!EXT.has(extname(p))) continue;
    const src = readFileSync(p, "utf8");
    src.split("\n").forEach((line, i) => {
      if (ALLOW.test(line)) return;
      for (const rx of BANNED) {
        if (rx.test(line)) {
          console.error(`✗ ${p}:${i + 1}  banned claim → ${line.trim().slice(0, 100)}`);
          failures++;
        }
      }
    });
  }
}

for (const r of ROOTS) { try { walk(r); } catch {} }

if (failures) {
  console.error(`\n${failures} banned claim(s) found. Build blocked.`);
  process.exit(1);
}
console.log("✓ No banned claims. Copy is compliant.");
