# Loan Manager — Corporate Website

The website of **Loan Manager**, a loan facilitation platform owned and operated
by **Rectangle Consultancy and Services Pvt. Ltd.**

Next.js 15 · React 19 · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · GSAP

**Status: frozen and production-ready.** 93 automated checks, 0 failures.
Design system and information architecture are frozen; changes require explicit
sign-off.

---

## Quick start

```bash
npm ci
cp .env.example .env.local     # add Firebase service account — see docs/ENVIRONMENT.md
npm run dev
```

Node 22 (`.nvmrc`). Minimum 20.11.

---

## Documentation

| Document | Read it when |
|---|---|
| **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** | Before changing anything |
| **[docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)** | Setting up Firebase or env vars |
| **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** | Deploying to Vercel |
| **[docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md)** | Before go-live |
| **[PRODUCTION-REPORT.md](PRODUCTION-REPORT.md)** | Audit results, metrics, blockers |

---

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build — **runs `verify` first and fails if it fails** |
| `npm run typecheck` | TypeScript, strict |
| `npm run check:claims` | Blocks banned claims in customer-facing copy |
| `npm run audit` | The 93-point production audit |
| `npm run verify` | All three. Run before every merge |

---

## The one rule

**`content/` is the single source of truth.** Every company fact, legal
sentence, product name and stated limit lives there. Components receive them and
never author them. This is what keeps the website, the mobile app and the CRM
from drifting apart.

If you are about to type the legal entity name into a `.tsx` file — stop. It
belongs in `content/company.ts`.

---

## What ships

| | |
|---|---|
| Routes | 18, statically generated |
| Components | 20 — 7 ship JavaScript, 13 are Server Components |
| Sitemap | 31 URLs |
| Legal documents | 6, rendered verbatim from `content/legal.ts` |
| Products | 7, from one template |
| Accessibility | WCAG 2.2 AA — contrast computed and enforced |
| Data | The website stores **no** PII. Enquiries → Firestore `asia-south1` → CRM |

---

## Enforced by CI

`prebuild` runs `verify`, so these cannot regress without failing the build:

- Banned claims (*guaranteed*, *pre-approved*, *instant loan*, *lowest rate*)
- Missing stated limits or ownership attribution on any page
- Colours outside the frozen token system
- Any text pair below WCAG AA contrast
- The legal entity name abbreviated or paraphrased
- Firebase client SDK appearing anywhere
- Unused imports, broken internal links, inline `<style>`, marketing filler

---

## Open blockers

Five items, none of them code. See
[docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md) §A.

1. Legal review of `content/legal.ts` by an Indian financial-services lawyer
2. `grievance@loanmanagerapp.com` pointed at a monitored mailbox
3. Founder and Co-Founder names and photographs
4. Confirmed typeface licence
5. Exact brand hex values from source

---

*Loan Manager is a loan facilitation platform owned and operated by Rectangle
Consultancy and Services Pvt. Ltd. Not a bank. Not an NBFC. We do not lend.*
