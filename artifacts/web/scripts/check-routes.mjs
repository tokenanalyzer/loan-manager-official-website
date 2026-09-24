#!/usr/bin/env node
/**
 * CI guard. Blocks the build on:
 *  1. internal links pointing at routes that do not exist
 *  2. company facts hardcoded outside content/ (web/app/CRM drift risk)
 *  3. pages missing metadata (SEO)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const issues = [];
const routes = new Set();

/** Route groups — `(name)` — organize files but contribute nothing to the URL. */
const isRouteGroup = (name) => /^\(.+\)$/.test(name);

function walkRoutes(dir, base = "") {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      walkRoutes(p, isRouteGroup(name) ? base : `${base}/${name}`);
    } else if (name === "page.tsx") {
      routes.add(base || "/");
    }
  }
}
walkRoutes("app");

const dynamic = [...routes].filter((r) => r.includes("["));
const staticR = new Set([...routes].filter((r) => !r.includes("[")));

function resolves(h) {
  if (staticR.has(h)) return true;
  const parts = h.replace(/^\/|\/$/g, "").split("/");
  return dynamic.some((d) => {
    const dp = d.replace(/^\/|\/$/g, "").split("/");
    return dp.length === parts.length && dp.every((a, i) => a.startsWith("[") || a === parts[i]);
  });
}

const FACTS = ["73041 73640", "B/116", "support@loanmanagerapp.com", "grievance@loanmanagerapp.com"];
const files = [];
function walkSrc(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (name !== "node_modules") walkSrc(p); }
    else if (/\.tsx?$/.test(name)) files.push(p);
  }
}
for (const d of ["app", "components", "lib"]) { try { walkSrc(d); } catch {} }

for (const p of files) {
  const src = readFileSync(p, "utf8");
  for (const m of src.matchAll(/href[=:]\s*[{"']\s*["']?(\/[a-z0-9\-/]*)["']/g)) {
    const h = m[1].replace(/\/$/, "") || "/";
    if (!resolves(h)) issues.push(`${p}  unresolved link → ${h}`);
  }
  for (const f of FACTS) {
    if (src.includes(f)) issues.push(`${p}  hardcoded company fact "${f}" — import from content/company.ts`);
  }
  const norm = p.replace(/\\/g, "/");
  if (norm.endsWith("page.tsx") && norm.startsWith("app/(marketing)/") && !/export (const metadata|async function generateMetadata)/.test(src)) {
    issues.push(`${p}  missing metadata export`);
  }
}

if (issues.length) {
  console.error("Route/content integrity failures:\n");
  issues.forEach((i) => console.error("  ✗", i));
  process.exit(1);
}
console.log(`✓ ${staticR.size} static + ${dynamic.length} dynamic routes. Links resolve, no drift, metadata complete.`);
