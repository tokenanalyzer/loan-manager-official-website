# Architecture & Maintenance

For whoever works on this next. Read this before changing anything.

---

## 1. The one rule

**`content/` is the single source of truth. Nothing in `app/` or `components/`
restates a company fact.**

Every legal sentence, product name, process stage, limit and address lives in
`content/`. A component receives it; it never authors it. This is the mechanism
that keeps the website, the mobile app and the CRM from drifting apart, and it
is enforced by the audit.

If you find yourself typing "Rectangle Consultancy and Services Pvt. Ltd." into
a `.tsx` file, stop. It belongs in `content/company.ts`.

---

## 2. Structure

```
app/
  layout.tsx          root shell, fonts, metadata, JSON-LD
  page.tsx            homepage
  globals.css         design tokens (@theme) + base + utilities
  actions.ts          enquiry server action → Firestore
  sitemap.ts          31 URLs, derived from content/
  robots.ts
  loading|error|not-found.tsx
  services/[slug]/    7 product pages from one template
  legal/[doc]/        6 legal documents from one template
  insights/[slug]/    articles with author + reviewer
  about/ process/ technology/ partners/ tools/ contact/

components/
  ui/                 primitives + signature components
  sections/           SiteHeader, SiteFooter

content/              ← SINGLE SOURCE OF TRUTH
  company.ts          entity, attribution, limits, products, process, rigour
  products.ts         per-product detail
  legal.ts            the six documents, verbatim
  insights.ts         articles

lib/
  utils.ts            cn(), Indian numbering, EMI
  motion.ts           duration, easing, spring tokens

scripts/
  check-claims.mjs    blocks banned claims
  audit.mjs           93-point production audit
```

---

## 3. The design system is frozen

Tokens live in `app/globals.css` under `@theme`. **Do not author a colour,
gradient, radius, shadow or spacing value in a component.** The audit fails the
build on raw hex outside the token layer.

### Colour

Three grounds — `canvas` (light), `surface` (white), `linen` (warm) — plus the
dark family for inverted sections. `blue-500` is the action colour and is
deliberately scarce; `blue-600` exists solely because `blue-500` fails WCAG AA
as link text on light grounds.

Product colours are restricted to a 4 px indicator bar and a 12 % icon tint.
Never as backgrounds, buttons or text.

### Gradients

Exactly three: `grad-depth`, `grad-signal`, `grad-veil`. A fourth is a design
change and requires explicit approval.

### Type

Plus Jakarta Sans for prose, JetBrains Mono for the operational layer — numbers,
timelines, statuses, section indices. That split is the brand's visual signature
and comes directly from what the business does: warm where we speak to you,
precise where we handle your file.

---

## 4. Signature components

These carry the identity. Understand them before editing.

| Component | Rule |
|---|---|
| `LedgerLine` | Opens every section. The structural spine that makes the site read as one numbered document |
| `StatedLimit` | Accompanies **every** claim and every calculated figure. Leads with a short declarative, detail beneath. Amber, never red. Never below 14 px |
| `PageClose` | Every page ends here, with a **contextual** next step. Five presets by audience. Attribution sits beneath as a quiet sign-off |
| `EntityLine` / `EntityPanel` | The only components that state ownership |
| `ProcessTrack` | The one component that earns GSAP |
| `EstimatorPanel` | Client-side only. Nothing transmitted, and it says so |
| `PartnerGrid` / `CredentialCard` | Designed empty states. Never a placeholder logo or a stock portrait |

---

## 5. Motion

Every animation must answer: **what did that explain?** If it cannot, cut it.

- A section head arrives as **one gesture**, not a queue of fading elements
- Only genuinely parallel content (a card grid) earns a 64 ms stagger
- Travel is 18 px. Long travel reads as a page performing
- Entrances fire **once** and never replay on scroll-back
- No parallax on content, no scroll-jacking, no pinning, no animated counters
- **The logo never animates**
- `prefers-reduced-motion` is honoured in CSS *and* in JS

---

## 6. Adding content

**A new insight article** → add to `content/insights.ts`. The route, metadata,
JSON-LD and sitemap entry are generated. Author and reviewer are required.

**A new legal document** → add to `content/legal.ts` and `LEGAL_SLUGS`.

**Changing a product** → `content/products.ts`. Never edit the template.

**A new page** → this is an architecture change. The IA is frozen; get approval.

---

## 7. Adding a partner bank

Currently `PartnerGrid` renders reserved slots. When legal clearance arrives:

1. Add a `LendingPartner` entry with name and logo
2. Set `isPublished: true`
3. The grid fills. **No layout change is required** — this was designed in

---

## 8. Adding the leadership photographs

1. Place images in `public/brand/` (4:5 aspect, ≥ 800 px wide)
2. Set `photo` in `content/company.ts` → `LEADERSHIP`
3. `CredentialCard` switches from the typographic empty state automatically

---

## 9. Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript, strict, no emit |
| `npm run check:claims` | **Blocks banned claims** |
| `npm run audit` | **93-point production audit** |
| `npm run verify` | All three. Run before every merge |

---

## 10. What the audit enforces

Run `npm run audit` to see all 93. It fails the build on:

- Any banned claim in customer-facing copy
- A page missing metadata, an `h1`, its stated limits, ownership attribution, or
  a deliberate ending
- A colour used outside the frozen token system
- Any text pair below WCAG 2.2 AA — **computed from live tokens**
- The legal entity name abbreviated or paraphrased
- Firebase client SDK appearing anywhere
- Unused imports, broken internal links, inline `<style>`
- Marketing filler ("seamless", "cutting-edge", "empower", and similar)

**Do not disable a check to ship faster.** If a check is wrong, fix the check
and explain why in the commit. Twice during development the audit flagged
correct code — both times the regex was wrong, not the code, and tightening the
check was the right fix. An audit that cries wolf gets ignored, and then it
protects nothing.

---

## 11. Known limitations

- **Lighthouse and Core Web Vitals have never been measured.** The budgets in
  the Production Report are targets. Record real figures before claiming them.
- **Screen-reader behaviour is untested** in NVDA, JAWS and VoiceOver.
- **The logo is a 113 KB PNG.** A vector or AVIF version would remove ~90 KB
  from every page load.
- **Typeface and brand colours are placeholders** pending confirmation. Both
  swap without structural change.
- **The legal documents have not been reviewed by a lawyer.** This is the
  highest-risk open item.
- **Intermittent CLS (~0.3) under CPU-throttled Lighthouse runs, on Next.js
  16.2.12 / React 19.1.0 — known upstream hydration edge case, not a launch
  blocker.** A layout shift on the page footer appears on roughly 60–100% of
  throttled loads (both mobile and desktop Lighthouse presets), but only when
  real client JS hydrates — confirmed absent with JavaScript disabled entirely.
  Ruled out as the cause, each individually verified by removing it and
  re-testing: `CustomCursor`, `SiteHeader`, every `Reveal`/`RevealGroup`
  (Framer Motion) instance, `next/link` prefetching, the `.glass`/`grad-depth`/
  `min-h-panel` CSS utilities, and page height/content in isolation on a
  freshly-added test route. Confirmed **not fixed** on the newest available
  Next.js build (`16.3.0-preview.10`, same React 19.1.0) — so it is not a
  known-and-patched regression waiting on a version bump. Do not chase this
  further without a minimal reproducible case outside this app, and do not
  downgrade React or add a workaround to mask it. Re-evaluate only if a future
  stable React or Next.js release explicitly lists a fix for this class of
  issue.

---

## 12. If you are asked to redesign

The design system and information architecture are frozen by explicit
instruction. Changes to layout, colour, type, spacing, motion or page structure
require sign-off from the business owner.

Bug fixes, accessibility improvements, performance work and content updates do
not.
