# Launch Checklist

Work top to bottom. Nothing below **Section D** should begin until every
blocker in **Section A** is closed.

---

## A. Blockers — the site must not go live without these

None are code. All five were flagged in the Production Report.

- [ ] **A1 · Legal review.** `content/legal.ts` reviewed and formally adopted by
      a qualified Indian financial-services lawyer.
      *Highest risk. These six documents are what you are judged against in a
      dispute or an inspection.*
      **Owner: Legal**

- [ ] **A2 · Grievance mailbox.** `grievance@loanmanagerapp.com` created,
      monitored, and a named officer assigned behind it.
      *A personal Gmail as the grievance channel is a visible credibility
      failure and a regulatory exposure.*
      **Owner: Operations**

- [ ] **A3 · Leadership.** Founder and Co-Founder names, roles and photographs
      supplied. Update `content/company.ts` → `LEADERSHIP`; add images to
      `public/brand/`.
      *Until then the page renders an empty state and "named accountability" is
      an unsupported claim.*
      **Owner: Company**

- [ ] **A4 · Typeface licence.** Confirm the licensed family and web licence.
      Plus Jakarta Sans is a working placeholder; the type scale survives a swap.
      **Owner: Company**

- [ ] **A5 · Brand colours.** Supply exact hex values from the source design
      files. Current values are sampled from compressed screenshots. Token names
      will not change; only the values in `app/globals.css` `@theme`.
      **Owner: Company**

---

## B. Strongly recommended before launch

- [ ] **B1 · Logo weight.** Supply a vector (SVG) or AVIF/WebP logo. The current
      PNG is 113 KB and loads in the header of every page — roughly 90 KB of
      avoidable weight on every first visit.

- [ ] **B2 · Production domain confirmed.** If it is not
      `www.loanmanagerapp.com`, update `SITE` in `app/layout.tsx` **and**
      `app/sitemap.ts`. Canonicals and the sitemap derive from it.

- [ ] **B3 · Data retention.** Decide the enquiry retention period, implement a
      Firestore TTL or scheduled deletion, and confirm it matches what
      `/legal/privacy-policy` states.

- [ ] **B4 · Ecosystem sync.** Apply the same corrections to the mobile app:
      remove "Pre-approved" badges, rename "Credit profile %" to "Profile
      completeness", reconsider "Rewards", replace "FAST · SECURE · TRUSTED",
      and move relationship-contact collection inside the formal application.
      *Web and app must present the same company.*

---

## C. Infrastructure

- [ ] **C1** Firebase service account `website-enquiries` created with
      **Cloud Datastore User** only — not Owner, not Editor
- [ ] **C2** Firestore security rules deployed (`enquiries` deny-all to clients)
- [ ] **C3** Composite index on `enquiries` (`status` ASC, `createdAt` DESC)
- [ ] **C4** Three environment variables set in Vercel across Production,
      Preview and Development; private key marked **Sensitive**
- [ ] **C5** Vercel function region set to **`bom1` (Mumbai)**
- [ ] **C6** Domain added, apex redirecting to `www`, TLS issued
- [ ] **C7** Preview deployments protected by Vercel Authentication
- [ ] **C8** GitHub secrets added for CI (`FIREBASE_*`)

---

## D. Build verification

Run in order. All must pass.

- [ ] **D1** `npm ci`
- [ ] **D2** `npm run verify` → typecheck + claims guard + 93-point audit
- [ ] **D3** `npm run lint`
- [ ] **D4** `npm run build` — confirm all 18 routes prerender
- [ ] **D5** Initial JS under 170 KB gzipped in the build output

---

## E. Measured performance

Cannot be assumed. Record actual figures.

- [ ] **E1** Lighthouse mobile, throttled 4G, on `/`, `/services/home-loan`,
      `/legal/privacy-policy` — Performance ≥ 95, Accessibility 100,
      Best Practices 100, SEO 100
- [ ] **E2** LCP < 2.0 s · INP < 200 ms · CLS < 0.05
- [ ] **E3** WebPageTest from Mumbai on a mid-range Android
- [ ] **E4** Real-device load on 4G — the site must feel fast, not just score well

| Page | Perf | A11y | BP | SEO | LCP | INP | CLS |
|---|---|---|---|---|---|---|---|
| `/` | | | | | | | |
| `/services/home-loan` | | | | | | | |
| `/legal/privacy-policy` | | | | | | | |

---

## F. Accessibility

Automated checks cover roughly a third of WCAG. These are the rest.

- [ ] **F1** Keyboard-only pass across all 18 routes — every control reachable,
      focus always visible, no traps
- [ ] **F2** Mobile menu: Escape closes it, focus is contained, focus returns to
      the trigger
- [ ] **F3** VoiceOver (iOS and macOS) on homepage, a service page, the form
- [ ] **F4** NVDA (Windows) on the same three
- [ ] **F5** Enquiry form: errors announced, success announced, focus moves to
      the confirmation
- [ ] **F6** axe DevTools clean on every route
- [ ] **F7** 200 % browser zoom — no loss of content or function
- [ ] **F8** 320 px viewport — no horizontal scroll
- [ ] **F9** Windows High Contrast mode — structure remains legible

---

## G. Cross-browser

- [ ] **G1** iPhone Safari (current)
- [ ] **G2** Safari 15 — confirm glass renders via `-webkit-backdrop-filter`
- [ ] **G3** Android Chrome
- [ ] **G4** Samsung Internet
- [ ] **G5** Firefox
- [ ] **G6** Edge
- [ ] **G7** JavaScript disabled — content, navigation and legal documents readable
- [ ] **G8** Print `/legal/privacy-policy` — clean, URLs expanded

---

## H. Functional

- [ ] **H1** Submit a real enquiry → confirm the document lands in Firestore
      with `consentRecord` populated
- [ ] **H2** Confirm it reaches the CRM pipeline
- [ ] **H3** Force a failure (invalid key) → confirm the form degrades to
      WhatsApp and phone rather than losing the message
- [ ] **H4** Honeypot: a bot-filled `company` field is silently rejected
- [ ] **H5** All six legal documents render, with working contents navigation
- [ ] **H6** 404 and error boundaries render correctly
- [ ] **H7** Every internal link resolves (automated in the audit; spot-check
      the footer)
- [ ] **H8** WhatsApp and `tel:` links open correctly on a real phone

---

## I. Content and compliance

- [ ] **I1** No unverified statistics anywhere — no floor counts, square
      footage, team size, or "100% customer focused"
- [ ] **I2** No partner bank names or marks until legal clearance
- [ ] **I3** Ownership attribution visible on all 18 pages, the footer, and both
      ends of all six legal documents
- [ ] **I4** Legal entity never abbreviated (enforced by audit)
- [ ] **I5** Grievance officer named with the institutional email
- [ ] **I6** Registered office correct and current
- [ ] **I7** Legal effective dates correct after A1

---

## J. SEO

- [ ] **J1** `sitemap.xml` returns 31 URLs
- [ ] **J2** `robots.txt` correct
- [ ] **J3** Canonicals correct on static and dynamic routes
- [ ] **J4** Structured data validates in the Rich Results Test
- [ ] **J5** Schema does **not** declare `FinancialService` or
      `BankOrCreditUnion`
- [ ] **J6** Search Console verified, sitemap submitted
- [ ] **J7** Open Graph previews render correctly in WhatsApp and LinkedIn

---

## K. Go-live

- [ ] **K1** Final `npm run verify` on the release commit
- [ ] **K2** Deploy to production
- [ ] **K3** Post-deployment `curl` checks from `docs/DEPLOYMENT.md` §5
- [ ] **K4** Confirm HTTPS and the apex → `www` redirect
- [ ] **K5** Submit one live enquiry end-to-end
- [ ] **K6** Tag the release

---

## L. First week

- [ ] **L1** Alert configured: zero enquiries in 24 hours during business hours
- [ ] **L2** Runtime logs reviewed daily for enquiry failures
- [ ] **L3** Search Console checked for coverage errors
- [ ] **L4** Core Web Vitals field data reviewed once real traffic accumulates
- [ ] **L5** Any correction made at the source in `content/`, never inline on a
      page

---

## Sign-off

| Area | Name | Date |
|---|---|---|
| Legal review (A1) | | |
| Compliance (I) | | |
| Engineering (C, D, E) | | |
| Accessibility (F) | | |
| Business owner | | |

---

**Standing guarantee.** With `npm run verify` running before `build` in CI, the
following cannot regress without failing the build: banned claims, missing
stated limits, missing ownership attribution, colours outside the frozen token
system, text below WCAG AA contrast, pages without metadata or an `h1`, unused
imports, broken internal links, and inline `<style>`.
