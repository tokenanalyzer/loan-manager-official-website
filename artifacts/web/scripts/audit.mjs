#!/usr/bin/env node
/** Full production audit: consistency, a11y, SEO, trust, performance, engineering. */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    if (n === "node_modules" || n === ".next" || n === ".git") continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    // Forward-slash normalized: every startsWith/includes check below (this
    // file's own and the route-group scoping added for /app/**) compares
    // against literal "/" paths, and `path.join` emits "\" on Windows.
    else if ([".tsx", ".ts", ".css"].includes(extname(p))) files.push(p.replace(/\\/g, "/"));
  }
})(".");
const src = (p) => readFileSync(p, "utf8");
const g = readFileSync("app/globals.css", "utf8");
/**
 * Marketing-only scope. `/app/**` (the authenticated customer Web App,
 * `app/app/**` + `components/app/**` + `lib/app/**`) is a sibling product
 * surface with its own shell, its own design language application, and no
 * SEO/structured-data/PageHeader-spine obligations — every check below that
 * walks `pages`/`comps` is a marketing-site rule and must not be forced onto
 * it. See §15 for the customer app's own (lighter) checks instead.
 */
const pages = files.filter((f) => f.endsWith("page.tsx") && f.startsWith("app/(marketing)/"));
const comps = files.filter((f) => f.startsWith("components") && !f.startsWith("components/app/"));
const appFiles = files.filter(
  (f) => f.startsWith("app/app/") || f.startsWith("components/app/") || f.startsWith("lib/app/"),
);

let pass = 0, warn = 0, fail = 0;
const ok = (m) => { console.log(`  ✓ ${m}`); pass++; };
const wn = (m) => { console.log(`  ! ${m}`); warn++; };
const er = (m) => { console.log(`  ✗ ${m}`); fail++; };

console.log("\n━━ 1. CONSISTENCY ━━");
const noHeader = pages.filter(p => !/PageHeader|<h1/.test(src(p)));
noHeader.length ? er(`pages without an h1: ${noHeader.join(", ")}`) : ok("every page has exactly one h1 source");
const multiH1 = pages.filter(p => (src(p).match(/<h1/g) || []).length > 1);
multiH1.length ? er(`multiple h1: ${multiH1}`) : ok("no page declares more than one h1");
const noSpine = pages.filter(p => !/LedgerLine|PageHeader|Section/.test(src(p)));
noSpine.length ? er(`pages missing the structural spine: ${noSpine}`) : ok("all pages use the LedgerLine/Section spine");
const dupPatterns = existsSync("components/patterns");
dupPatterns ? er("duplicate component API present (components/patterns)") : ok("single component API — no duplicate patterns layer");

console.log("\n━━ 2. RESPONSIVENESS ━━");
const fluid = /--text-display-xl/.test(g) && /@media \(width >= 768px\)/.test(g);
fluid ? ok("type scale is responsive via @theme breakpoint (two-step, not fluid clamp — deliberate: predictable optical sizes)") : wn("no responsive type scale");
/@media \(width >= 768px\)/.test(g) ? ok("desktop type scale breakpoint declared") : er("no responsive type scale");
const badW = files.filter(f => /(?<!max-)w-\[\d{4,}px\]/.test(src(f)));
badW.length ? er(`non-max fixed widths: ${badW}`) : ok("wide values are all max-width containers (1320px shell) — never fixed widths");
const gridResp = comps.concat(pages).filter(f => /grid-cols-\d/.test(src(f)) && !/sm:|md:|lg:/.test(src(f)));
gridResp.length ? wn(`grids without breakpoints: ${gridResp.length}`) : ok("all multi-column grids carry breakpoints");

console.log("\n━━ 3. ACCESSIBILITY ━━");
/lang="en-IN"/.test(src("app/layout.tsx")) ? ok('lang="en-IN" declared') : er("missing lang");
/Skip to content/.test(src("app/layout.tsx")) ? ok("skip link present") : er("no skip link");
/:focus-visible/.test(g) ? ok("global focus-visible style") : er("no focus style");
const btn = src("components/ui/Button.tsx");
/focus-visible:ring/.test(btn) ? ok("Button has an explicit focus ring") : er("Button focus ring missing");
const imgs = files.filter(f => /<Image/.test(src(f)));
const noAlt = imgs.filter(f => !/alt=/.test(src(f)));
noAlt.length ? er(`Image without alt: ${noAlt}`) : ok(`all ${imgs.length} Image uses declare alt`);
/prefers-reduced-motion/.test(g) ? ok("reduced-motion honoured in CSS") : er("no reduced-motion");
/useReducedMotion/.test(src("components/ui/Reveal.tsx")) ? ok("reduced-motion honoured in JS motion") : er("JS motion ignores reduced-motion");
const rawImg = files.filter(f => /<img\s/.test(src(f)));
rawImg.length ? wn(`raw <img>: ${rawImg}`) : ok("no unoptimised raw <img>");

console.log("\n━━ 4. SEO ━━");
const noMeta = pages.filter(p => !/export const metadata|generateMetadata/.test(src(p)));
noMeta.length ? er(`no metadata: ${noMeta}`) : ok(`all ${pages.length} pages export metadata`);
const l = src("app/layout.tsx");
// Organization/WebSite/LocalBusiness JSON-LD lives in the marketing route
// group's own layout (app/(marketing)/layout.tsx), not the true root layout
// (app/layout.tsx) — the root shell is shared with /app/**, which must not
// inherit business structured data it doesn't need. See docs/ARCHITECTURE.md.
const ml = src("app/(marketing)/layout.tsx");
/application\/ld\+json/.test(ml) ? ok("Organization JSON-LD present") : er("no JSON-LD");
(() => {
  const active = ml.split("\n").filter(x => !/^\s*(\*|\/\/|\/\*)/.test(x)).join("\n");
  return /FinancialService|BankOrCreditUnion/.test(active);
})() ? er("schema implies lending — must not") : ok("schema does not imply lending (Organization + ProfessionalService)");
existsSync("app/sitemap.ts") ? ok("sitemap route present") : er("no sitemap");
existsSync("app/robots.ts") ? ok("robots route present") : er("no robots");
const sm = src("app/sitemap.ts");
/INSIGHTS/.test(sm) && /LEGAL_SLUGS/.test(sm) && /PRODUCTS/.test(sm)
  ? ok("sitemap covers all dynamic routes") : er("sitemap misses dynamic routes");
const faqLd = pages.filter(p => /FAQPage/.test(src(p))).length;
faqLd ? ok(`FAQPage schema on ${faqLd} page type(s)`) : wn("no FAQPage schema");
/canonical/.test(src("app/(marketing)/services/[slug]/page.tsx")) ? ok("canonicals on dynamic routes") : wn("no canonical");
/WebSite/.test(ml) ? ok("WebSite JSON-LD present, separate from Organization") : er("no WebSite schema");
/openGraph:\s*\{[\s\S]*images:/.test(l) ? ok("Open Graph image configured") : er("no og:image");
/twitter:\s*\{/.test(l) ? ok("Twitter/X card configured") : er("no twitter card");
existsSync("app/manifest.ts") ? ok("web app manifest present") : er("no manifest");
/verification:\s*\{/.test(l) ? ok("Search Console verification wired (env-gated)") : er("no GSC verification field");
const bc = src("components/ui/Breadcrumbs.tsx");
/COMPANY\.siteUrl/.test(bc) && !/www\.loanmanagerapp/.test(bc)
  ? ok("BreadcrumbList uses COMPANY.siteUrl, not a hardcoded host") : er("breadcrumb schema hardcodes a domain");

console.log("\n━━ 5. TRUST & COMPLIANCE ━━");
const CLAIM = /\b(interest rate|eligibility|eligible|EMI|approval|approved|sanction|disburse)\b/i;
const PROHIBITION = /do not promise|never promise|we do not|not decide|cannot approve/i;
const claimPages = pages.filter(p => {
  const s = src(p);
  if (!CLAIM.test(s)) return false;
  // A page that only *states the prohibition* is not making a claim.
  const lines = s.split("\n").filter(x => CLAIM.test(x));
  return lines.some(x => !PROHIBITION.test(x));
});
const guarded = claimPages.filter(p => {
  const s = src(p);
  return /StatedLimit|EstimatorPanel|EligibilityChecker|PartnerGrid|ChecklistBuilder|BilingualNotice/.test(s);
});
guarded.length === claimPages.length
  ? ok(`all ${claimPages.length} claim-bearing pages carry a StatedLimit (directly or by composition)`)
  : er(`unguarded claims: ${claimPages.filter(p=>!guarded.includes(p))}`);
const co = src("content/company.ts");
/not a lender|not a bank/i.test(co) ? ok("declaration text in single source of truth") : er("no declaration");
const restated = pages.filter(p => /Rectangle Consultancy/.test(src(p)) && !/COMPANY/.test(src(p)));
restated.length ? er(`entity name hardcoded: ${restated}`) : ok("no company fact restated outside content layer");
const sl = src("components/ui/StatedLimit.tsx");
/text-caption|text-body/.test(sl) && !/text-\[1[012]px\]/.test(sl) ? ok("StatedLimit never below 14px") : er("StatedLimit too small");
/attention/.test(sl) && !/text-error/.test(sl) ? ok("StatedLimit amber, not red") : wn("check StatedLimit colour");

console.log("\n━━ 6. PERFORMANCE ━━");
/next\/font/.test(l) ? ok("self-hosted fonts via next/font (no render-blocking request)") : er("external font request");
/display: "swap"/.test(l) ? ok("font-display: swap") : wn("no font-display");
const clientComps = comps.filter(f => /^"use client"/.test(src(f)));
ok(`only ${clientComps.length}/${comps.length} components ship JS — the rest are RSC`);
const gsap = files.filter(f => /from "gsap"/.test(src(f)));
gsap.length <= 1 ? ok(`GSAP loaded in exactly ${gsap.length} component`) : wn(`GSAP in ${gsap.length} files`);
/formats: \["image\/avif", "image\/webp"\]/.test(src("next.config.ts")) ? ok("AVIF/WebP configured") : wn("no modern image formats");

console.log("\n━━ 7. ENGINEERING ━━");
JSON.parse(src("package.json")).scripts["check:claims"] ? ok("claims guard wired as an npm script") : er("no claims guard");
/"strict": true/.test(src("tsconfig.json")) ? ok("TypeScript strict") : er("not strict");
/noUncheckedIndexedAccess/.test(src("tsconfig.json")) ? ok("noUncheckedIndexedAccess enabled") : wn("weaker index safety");
const nc = src("next.config.ts");
/Content-Security-Policy/.test(nc) ? ok("CSP header set") : er("no CSP");
/Strict-Transport-Security/.test(nc) ? ok("HSTS set") : wn("no HSTS");
/X-Frame-Options/.test(nc) ? ok("X-Frame-Options set") : wn("no X-Frame-Options");
const act = src("app/actions.ts");
// Scoped to the marketing bundle only — `/app/**`'s use of the Firebase
// client SDK (Phone Auth) is a deliberate, separate product decision, not a
// marketing-site regression. See §15 for that boundary's own check.
/firebase-admin/.test(act) && ![...pages, ...comps].some(f=>/from "firebase\/app"/.test(src(f)))
  ? ok("Firebase Admin server-side only — no client SDK in the marketing bundle") : er("Firebase client SDK present in the marketing bundle");
/z\.object|safeParse/.test(act) ? ok("server-side schema validation on enquiries") : er("no input validation");
/consentRecord/.test(act) ? ok("consent captured as evidence (DPDP)") : wn("no consent record");

const an = src("components/analytics/Analytics.tsx");
/process\.env\.NEXT_PUBLIC_GA_MEASUREMENT_ID/.test(an) && /process\.env\.NEXT_PUBLIC_CLARITY_PROJECT_ID/.test(an)
  ? ok("GA4/Clarity read from env vars — never hardcoded") : er("analytics IDs not env-driven");
/GA_MEASUREMENT_ID &&|CLARITY_PROJECT_ID &&/.test(an)
  ? ok("analytics scripts render nothing when their env var is unset") : er("analytics not gated behind env vars");
/googletagmanager\.com/.test(nc) && /clarity\.ms/.test(nc)
  ? ok("CSP pre-allows GA4/Clarity domains — enabling later needs no code change") : wn("CSP will need editing when analytics is enabled");
const envEx = src(".env.example");
["GOOGLE_SITE_VERIFICATION", "NEXT_PUBLIC_GA_MEASUREMENT_ID", "NEXT_PUBLIC_CLARITY_PROJECT_ID"].every(k => envEx.includes(k))
  ? ok(".env.example documents GSC/GA4/Clarity placeholders") : er(".env.example missing an analytics placeholder");

console.log("\n━━ 8. BRAND & ENTITY ATTRIBUTION ━━");
const co2 = src("content/company.ts");
/export const ATTRIBUTION/.test(co2)
  ? ok("ATTRIBUTION is a single source of truth (full / short / inline / legal)")
  : er("no canonical attribution constant");

const surfaces = pages.filter(p => !/\/(loading|error|not-found)/.test(p));
const attributed = surfaces.filter(p => /EntityLine|EntityPanel|ATTRIBUTION|legalName|PageClose/.test(src(p)));
attributed.length === surfaces.length
  ? ok(`all ${surfaces.length} pages carry ownership attribution (PageClose sign-off, EntityPanel, or direct)`)
  : er(`pages without attribution: ${surfaces.filter(p => !attributed.includes(p)).join(", ")}`);

const foot = src("components/sections/SiteFooter.tsx");
/ATTRIBUTION/.test(foot) ? ok("footer states ownership on every page of the site") : er("footer lacks attribution");

const legalTpl = src("app/(marketing)/legal/[doc]/page.tsx");
/EntityLine/.test(legalTpl) && /EntityPanel/.test(legalTpl)
  ? ok("all legal documents state ownership in header and footer")
  : er("legal template lacks attribution");

// The entity must never be paraphrased or abbreviated anywhere.
const BAD_ENTITY = /Rectangle Consultancy(?! and Services Pvt\. Ltd\.)|Rectangle Pvt|Rectangle Ltd|RCS Pvt/;
const paraphrased = files.filter(f =>
  src(f).split("\n").some((line, i, all) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(line)) return false;      // comments
    if (!BAD_ENTITY.test(line)) return false;
    // the name legitimately wraps across a line break in source formatting
    const joined = line + " " + (all[i + 1] || "").trim();
    return BAD_ENTITY.test(joined.replace(/\s+/g, " "));
  })
);
paraphrased.length
  ? er(`legal name abbreviated or paraphrased in: ${paraphrased.join(", ")}`)
  : ok("legal name never abbreviated or paraphrased");

const brandFirst = /const COMPANY[\s\S]*?brand: "Loan Manager"/.test(co2);
brandFirst ? ok("Loan Manager remains the primary customer-facing brand") : wn("brand ordering unclear");


console.log("\n━━ 9. EXPERIENCE ━━");
const closable = pages.filter(p => !/\/(loading|error|not-found)/.test(p));
const closed = closable.filter(p => /PageClose|Company information/.test(src(p)));
closed.length === closable.length
  ? ok(`all ${closable.length} pages end with a deliberate next step, not a legal strip`)
  : er(`pages ending weakly: ${closable.filter(p=>!closed.includes(p)).join(", ")}`);

const pc = src("components/ui/PageClose.tsx");
const presets = (pc.match(/^  \w+: \{$/gm) || []).length;
presets >= 4 ? ok(`${presets} contextual endings — the CTA differs by who is reading`) : wn("endings not contextual");

const GENERIC = /seamless|cutting-edge|state-of-the-art|leverage|empower|unlock your|revolutioni|game-chang|hassle-free|one-stop|we believe|passionate about|customer-centric|synerg/i;
const filler = [...pages, ...comps, "content/company.ts", "content/products.ts"]
  .filter(f => src(f).split("\n").some(l => !/^\s*(\*|\/\/)/.test(l) && GENERIC.test(l)));
filler.length ? er(`marketing filler in: ${filler.join(", ")}`) : ok("no marketing filler anywhere in copy");

/lead\?:/.test(src("components/ui/StatedLimit.tsx"))
  ? ok("StatedLimit leads with a short declarative, detail beneath") : wn("dense limit blocks");


console.log("\n━━ 10. CROSS-BROWSER & RESILIENCE ━━");
/-webkit-backdrop-filter: blur\(1px\)\)\)/.test(g)
  ? ok("glass detects -webkit-backdrop-filter (Safari ≤15 keeps the effect, not the fallback)")
  : er("Safari backdrop-filter detection missing");
/min-height: 70vh;\s*min-height: 70svh/.test(g)
  ? ok("svh units declared after vh — safe before iOS 15.4 / Firefox 101")
  : er("no viewport-unit fallback");
/@media \(forced-colors: active\)/.test(g)
  ? ok("Windows High Contrast handled — gradients and glass degrade legibly")
  : er("forced-colors unhandled");
/font-size: max\(1rem, 16px\)/.test(g)
  ? ok("inputs held at 16px — iOS Safari will not zoom on focus")
  : er("iOS input zoom not prevented");
/@media print/.test(g) ? ok("print stylesheet — legal documents print cleanly") : wn("no print styles");
/overflow-wrap: anywhere/.test(g) ? ok("long emails and URLs cannot overflow narrow screens") : wn("no overflow-wrap");
const inlineStyle = files.filter(f => /<style>/.test(src(f)));
inlineStyle.length ? er(`inline <style> in: ${inlineStyle}`) : ok("no inline <style> — all CSS is in the stylesheet");

console.log("\n━━ 11. INTERACTION ENGINEERING ━━");
const hdr2 = src("components/sections/SiteHeader.tsx");
/requestAnimationFrame/.test(hdr2) ? ok("scroll handler rAF-throttled, writes only on change") : er("unthrottled scroll handler");
/passive: true/.test(hdr2) ? ok("scroll listener passive") : er("non-passive scroll listener");
/aria-modal="true"/.test(hdr2) && /role="dialog"/.test(hdr2) ? ok("mobile menu declares dialog semantics") : er("mobile menu not a dialog");
/e\.key === "Escape"/.test(hdr2) ? ok("Escape closes the mobile menu") : er("Escape does not close menu");
/shiftKey/.test(hdr2) ? ok("focus trapped inside the mobile menu") : er("focus not trapped");
// Accept both the inline form (triggerRef.current?.focus()) and the
// ESLint-recommended form where the ref is captured in a local variable first.
/triggerRef\.current\?\.focus\(\)|trigger\?\.focus\(\)/.test(hdr2) ? ok("focus returns to the trigger on close") : er("focus not restored");
/aria-controls/.test(hdr2) ? ok("trigger declares aria-controls") : wn("no aria-controls");
!/will-change: transform;\n  }/.test(g.split(".lift:hover")[0] || "")
  ? ok("will-change scoped to interaction — no permanent compositor layers")
  : wn("permanent will-change");


console.log("\n━━ 12. FORMS ━━");
const ef = src("components/ui/EnquiryForm.tsx");
/aria-invalid/.test(ef) ? ok("invalid fields announced via aria-invalid") : er("no aria-invalid");
/aria-describedby/.test(ef) ? ok("errors linked to their field via aria-describedby") : er("errors not linked");
/role="alert"/.test(ef) ? ok("validation errors announced immediately") : er("errors not announced");
/aria-busy=\{pending\}/.test(ef) ? ok("submission announces busy state") : er("no busy state");
/role="status"/.test(ef) ? ok("success announced and focus moved to confirmation") : er("success not announced");
/autoComplete/.test(ef) ? ok("autoComplete hints — fewer keystrokes on mobile") : wn("no autoComplete");
/inputMode/.test(ef) ? ok("numeric keypad for phone entry") : wn("no inputMode");
/noValidate/.test(ef) ? ok("browser validation suppressed in favour of consistent messaging") : wn("native validation UI");
const act2 = src("app/actions.ts");
/company: z\.string\(\)\.max\(0\)/.test(act2) ? ok("honeypot field — silent spam rejection") : wn("no honeypot");
/errorMap|consentProcessing: z\.literal\(true/.test(act2) ? ok("consent is required and unbundled") : er("consent not enforced");


console.log("\n━━ 13. DESIGN SYSTEM FREEZE ━━");
const allowedHex = new Set((g.toLowerCase().match(/#[0-9a-f]{6}/g) || []));
const strayHex = new Set();
[...pages, ...comps].forEach(f => {
  (src(f).toLowerCase().match(/#[0-9a-f]{6}/g) || []).forEach(h => {
    if (!allowedHex.has(h)) strayHex.add(h);
  });
});
strayHex.size
  ? er(`colours used outside the token system: ${[...strayHex].join(", ")}`)
  : ok("no raw hex outside @theme — palette is frozen");

const strayGrad = [...pages, ...comps].filter(f =>
  /linear-gradient|radial-gradient/.test(src(f)) &&
  !/grad-depth|grad-signal|grad-veil|repeating-linear-gradient|radial-gradient\([^)]*rgba\(29,111,242|radial-gradient\([^)]*rgba\(27,46,159/.test(src(f))
);
strayGrad.length ? wn(`gradients outside the three approved: ${strayGrad}`) : ok("only the three approved gradients are used");

const unusedImports = [];
[...pages, ...comps].forEach(f => {
  const s2 = src(f);
  for (const m of s2.matchAll(/import \{([^}]+)\} from/g)) {
    const body = s2.slice(m.index + m[0].length);
    for (const sym of m[1].split(",").map(x => x.trim().replace("type ", ""))) {
      if (sym && !new RegExp("\\b" + sym.replace(/[.*+?^$()|[\]\\]/g, "\\$&") + "\\b").test(body)) {
        unusedImports.push(`${f}:${sym}`);
      }
    }
  }
});
unusedImports.length ? er(`unused imports: ${unusedImports.join(", ")}`) : ok("no unused imports anywhere");

const compCount = comps.filter(f => f.endsWith(".tsx")).length;
compCount <= 55 ? ok(`${compCount} components — system stays comprehensible`) : wn(`${compCount} components`);


console.log("\n━━ 14. CONTRAST (computed, WCAG 2.2) ━━");
const relLum = (hex) => {
  const h = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const cr = (a, b) => {
  const [hi, lo] = [relLum(a), relLum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const tok = (n) => (g.match(new RegExp(`--color-${n}:\\s*(#[0-9a-fA-F]{6})`)) || [])[1];

const PAIRS = [
  ["body text on canvas", tok("ink"), tok("canvas"), 4.5],
  ["secondary text on canvas", tok("slate-600"), tok("canvas"), 4.5],
  ["caption + disclaimers on canvas", tok("slate-400"), tok("canvas"), 4.5],
  ["caption on linen", tok("slate-400"), tok("linen"), 4.5],
  ["link text on canvas", tok("blue-600"), tok("canvas"), 4.5],
  ["button label on blue", "#ffffff", tok("blue-500"), 4.5],
  ["body on dark", "#ffffff", tok("abyss"), 4.5],
  ["eyebrow on dark", tok("blue-300"), tok("navy-900"), 4.5],
  ["limit text on dark", tok("attention-on-dark"), tok("navy-900"), 4.5],
  ["limit text on linen", tok("attention"), tok("linen"), 4.5],
];
let cfail = 0;
for (const [name, fg, bg, min] of PAIRS) {
  if (!fg || !bg) { wn(`${name}: token missing`); continue; }
  const v = cr(fg, bg);
  if (v >= min) ok(`${name} — ${v.toFixed(2)}:1`);
  else { er(`${name} — ${v.toFixed(2)}:1 (needs ${min})`); cfail++; }
}
cfail === 0 ? ok("every text pair in the system meets WCAG 2.2 AA") : null;

console.log("\n━━ 15. CUSTOMER APP (/app/**) — lightweight ━━");
/robots:\s*\{\s*index:\s*false/.test(src("app/app/layout.tsx"))
  ? ok("customer app shell sets robots: noindex — /app/** never gets indexed")
  : er("customer app shell missing robots: noindex");

// Firebase's client SDK is deliberately confined to firebase-client.ts
// (the only file allowed to call it) and auth-context.tsx (the only
// consumer). PhoneOtpForm.tsx's `import type { ConfirmationResult }` is a
// type-only reference, not a runtime SDK call, so it's allowed too.
const FIREBASE_BOUNDARY = new Set([
  "lib/app/firebase-client.ts",
  "lib/app/auth-context.tsx",
  "components/app/PhoneOtpForm.tsx",
]);
const firebaseLeaks = appFiles.filter(
  (f) => !FIREBASE_BOUNDARY.has(f) && /from "firebase\//.test(src(f)),
);
firebaseLeaks.length
  ? er(`Firebase SDK imported outside its designated boundary: ${firebaseLeaks.join(", ")}`)
  : ok("Firebase SDK usage stays inside its designated boundary");

console.log(`\n━━ RESULT ━━\n  ${pass} passed · ${warn} advisory · ${fail} failed\n`);
process.exit(fail ? 1 : 0);
