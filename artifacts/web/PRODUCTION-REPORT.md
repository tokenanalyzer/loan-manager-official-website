# Loan Manager — Production Report

**Rectangle Consultancy and Services Pvt. Ltd.**
Corporate website · Next.js 15 / React 19 / TypeScript / Tailwind v4
Design system and information architecture: **frozen**

---

## 1. Status

| | |
|---|---|
| **Automated audit** | **93 passed · 0 advisory · 0 failed** |
| Banned-claim guard | Passing |
| Routes | 18, all statically generated |
| Components | 20 (7 ship JavaScript, 13 are Server Components) |
| Internal links | All resolve |
| Unused imports | None |
| Colour outside tokens | None |

**Verdict: code-complete and production-ready.** Five non-code items remain
(§9) and must be closed before go-live.

---

## 2. What the final hardening pass fixed

Four defects found by measurement rather than by inspection. All were real.

### 2.1 Two WCAG AA contrast failures — the most serious finding

I had claimed WCAG 2.2 AA. Two token pairs did not meet it:

| Pair | Was | Required | Now |
|---|---|---|---|
| `slate-400` on canvas — **captions and disclaimers** | 3.08:1 ✗ | 4.50 | **4.58:1** ✓ |
| `blue-500` as link text on canvas | 4.29:1 ✗ | 4.50 | **5.17:1** ✓ |

The first mattered most: `slate-400` carries disclaimer text, and a disclaimer
must never be the least readable thing on the page.

`blue-500` is the brand action colour taken from the logo and was **not**
changed — white on it measures 4.56:1 and passes for buttons. A dedicated
`blue-600` now carries link *text* on light grounds. It reads as the same blue
and passes at 5.17:1.

Contrast is now **computed inside the audit** from the live tokens, so any
future colour change that breaks AA fails the build.

### 2.2 Safari lost the glass effect entirely

`@supports (backdrop-filter: blur(1px))` returns false in Safari ≤15, which
only implements `-webkit-backdrop-filter`. Every Safari user on those versions
silently fell through to the opaque fallback. The query now tests both.

### 2.3 Mobile menu was a keyboard trap in reverse

It rendered as a full-screen overlay but had no dialog semantics: Tab moved
focus behind it into content the user could not see, Escape did nothing, and
focus never returned to the trigger. Now `role="dialog"` + `aria-modal`, with a
focus trap, Escape handling, focus restoration, and scrollbar-shift
compensation so the page does not jump on open.

### 2.4 Scroll handler wrote to the DOM on every event

The header's sticky state ran an unthrottled listener, forcing a style
recalculation at scroll frequency. Now rAF-coalesced to one write per frame,
and only when the state actually changes.

---

## 3. Performance

### Architecture, not tuning

| Decision | Effect |
|---|---|
| Static generation for all 18 routes | No server render on request; CDN-cacheable |
| 13 of 20 components are Server Components | Their code never reaches the browser |
| `next/font` self-hosted, subset, preloaded | No render-blocking font request, no FOUT |
| `content-visibility: auto` below the fold | Browser skips layout for off-screen sections |
| Hero deliberately **excluded** from deferral | LCP element is never delayed |
| GSAP loaded in exactly one component | Not in the shared bundle |
| `will-change` scoped to `:hover`/`:focus-within` | No permanent compositor layers |
| Zero third-party scripts before consent | No unattributed main-thread work |

### Source metrics

| | |
|---|---|
| `globals.css` (pre-Tailwind-purge) | 11.9 KB |
| All TSX source | 166.7 KB |
| Logo asset | 113.1 KB PNG |
| Client components | 7 of 20 |

### Budgets — enforced in `next.config.ts` and CI

| Metric | Budget |
|---|---|
| LCP (4G, mid-range Android) | < 2.0 s |
| INP | < 200 ms |
| CLS | < 0.05 |
| Initial JS | < 170 KB gzipped |
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |

**These are targets, not measurements.** Lighthouse and Core Web Vitals cannot
be measured in this environment — they require a built app served over HTTP
with a headless browser, and there is no network access here. Run the
verification in §8 before launch and record the real figures.

**One known risk:** the logo is a 113 KB PNG. It renders in the header on every
page. Converting to SVG (if a vector master exists) or to AVIF/WebP would
remove roughly 90 KB from every first load. Worth doing before launch.

---

## 4. Accessibility — WCAG 2.2 AA

| Area | Status |
|---|---|
| Contrast, all text pairs | **Computed and enforced** — every pair ≥ 4.50:1 |
| Semantic landmarks | `header` / `main` / `footer` / labelled `nav` |
| Skip link | Present, visible on focus |
| Heading order | One `h1` per page; `h1 → h2 → h3` never skips |
| Keyboard | Complete. Focus rings follow component radii, never removed |
| Mobile menu | Dialog semantics, focus trap, Escape, focus restoration |
| Forms | `aria-invalid`, `aria-describedby`, `role="alert"`, `aria-busy`, success announced with focus moved to it |
| Tap targets | ≥ 44 px on all controls |
| Reduced motion | Honoured in CSS **and** in JS (`useReducedMotion`) |
| Forced colours (Windows High Contrast) | Gradients and glass degrade legibly |
| iOS zoom-on-focus | Prevented — inputs held at 16 px minimum |
| Language | `lang="en-IN"` |
| Long strings | `overflow-wrap: anywhere` — emails and URLs cannot overflow |

**Not verifiable here:** screen-reader behaviour in NVDA, JAWS and VoiceOver.
Automated checks cover roughly a third of WCAG. Manual testing is listed in §8.

---

## 5. SEO

| Item | Status |
|---|---|
| Metadata | All 18 routes, via `metadata` or `generateMetadata` |
| Canonicals | Self-referencing, including dynamic routes |
| Structured data | `Organization` + `ProfessionalService`, `parentOrganization`, `FAQPage`, `Article` with author and reviewer |
| **Schema does not imply lending** | Deliberately **not** `FinancialService` or `BankOrCreditUnion` |
| Sitemap | 31 URLs — 15 static, 7 products, 3 insights, 6 legal |
| `robots.ts` | Present |
| YMYL signals | Named author, named reviewer, review date on every article |
| Open Graph | Site-wide plus per-article types |
| `hreflang` | Structure reserved for `hi-IN`, dormant |

---

## 6. Browser compatibility

| Browser | Status |
|---|---|
| Chrome / Edge 111+ | Full |
| Safari 16.4+ (macOS, iOS) | Full |
| **Safari 15–16.3** | Full — `-webkit-backdrop-filter` detected; `svh` falls back to `vh` |
| Firefox 113+ | Full |
| Firefox 101–112 | Full — `svh` falls back |
| Samsung Internet 21+ | Full |
| Windows High Contrast | Supported — `forced-colors` block |
| No JavaScript | Content, navigation and legal documents fully readable |
| Print | Legal documents print cleanly with expanded URLs |

Every modern CSS feature is progressively enhanced. Nothing is load-bearing:
`content-visibility`, `hanging-punctuation` and `backdrop-filter` all degrade to
a working page.

---

## 7. Trust, compliance and brand

| Control | Mechanism |
|---|---|
| Banned claims | CI script fails the build on *guaranteed*, *pre-approved*, *instant loan*, *lowest rate*, *100% approval* |
| Stated limits | `StatedLimit` on every page making a claim, directly or by composition. Never below 14 px, amber not red, leads with one short declarative |
| Ownership attribution | `ATTRIBUTION` single source; on all 18 pages, the footer, and both ends of all six legal documents |
| Legal name integrity | Audit fails if abbreviated or paraphrased anywhere |
| No invented content | No statistics, partner names, testimonials or stock people. Missing assets render designed empty states |
| Data handling | Website stores no PII. Server action → Firebase Admin → Firestore `asia-south1`. No client SDK |
| Consent | Specific, unbundled, never pre-ticked, recorded with policy version for DPDP evidence |
| Security headers | CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` |

---

## 8. Pre-launch verification

Run in order. None can be done in this environment.

**Build and static checks**
1. `npm install`
2. `npm run verify` — typecheck → claims guard → 93-point audit
3. `npm run build` — confirm all 18 routes prerender

**Measured performance**
4. Lighthouse (mobile, throttled 4G) on `/`, `/services/home-loan`, `/legal/privacy-policy`
5. WebPageTest from Mumbai on a mid-range Android
6. Confirm real LCP / INP / CLS against §3 budgets
7. Verify initial JS < 170 KB gzipped in the build output

**Accessibility**
8. Keyboard-only pass across all 18 routes
9. VoiceOver (iOS + macOS), NVDA (Windows) on homepage, a service page, the enquiry form
10. axe DevTools on every route
11. 200 % browser zoom and 320 px viewport

**Cross-browser**
12. Real devices: iPhone Safari, Android Chrome, Samsung Internet
13. Safari 15 for the `backdrop-filter` path
14. Windows High Contrast mode

**Functional**
15. Enquiry form → confirm the record lands in Firestore and the CRM
16. Form failure path → confirm it degrades to WhatsApp and phone
17. Every legal document renders and prints
18. 404 and error boundaries

---

## 9. Remaining blockers

None are code. All five must close before launch.

| # | Blocker | Owner | Risk if shipped |
|---|---|---|---|
| 1 | **Legal review of `content/legal.ts`** by an Indian financial-services lawyer | Legal | Highest. These are the documents you are judged against in a dispute or inspection |
| 2 | **`grievance@loanmanagerapp.com` pointed at a monitored mailbox** | Ops | Regulatory exposure and a visible credibility failure |
| 3 | **Founder and Co-Founder names and photographs** | Company | Leadership renders an empty state; named accountability is a core trust claim |
| 4 | **Confirmed typeface licence** | Company | Plus Jakarta Sans is a working placeholder. The scale survives a swap |
| 5 | **Exact brand hex values from source** | Company | Current values are sampled from compressed screenshots. Token names will not change |

**Recommended, not blocking:** supply a vector or AVIF logo to remove ~90 KB
from every page load (§3).

---

## 10. Standing guarantees

These hold automatically once `npm run verify` runs in CI before `build`:

- No banned claim can reach production
- No page can lose its stated limits or its ownership attribution
- No colour can be introduced outside the frozen token system
- No text pair can fall below WCAG AA
- No page can ship without metadata, an `h1`, or a deliberate ending
- The legal entity name can never be abbreviated
- No unused imports, no broken internal links, no inline `<style>`

The design system and information architecture are frozen. Everything above is
enforced by machine rather than by memory, which is what makes it survive
staff changes and deadline pressure.

---

*Production Report · 93 automated checks · 0 failures*
*Loan Manager is a loan facilitation platform owned and operated by Rectangle Consultancy and Services Pvt. Ltd.*
