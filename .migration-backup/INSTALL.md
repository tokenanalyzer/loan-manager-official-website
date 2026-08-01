# Install

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

Node 22 recommended (`.nvmrc`); minimum 20.11.

---

## The enquiry form needs Firebase

Everything else runs immediately. Only `/contact` submission requires
credentials.

```bash
cp .env.example .env.local
```

Fill in three values from your Firebase service account JSON:

```bash
FIREBASE_PROJECT_ID=loan-manager-xxxxx
FIREBASE_CLIENT_EMAIL=website-enquiries@loan-manager-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
```

**The private key must be double-quoted with literal `\n`.** This is the single
most common setup failure. Full instructions: `docs/ENVIRONMENT.md`.

---

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build — runs `verify` first and **fails if it fails** |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, strict |
| `npm run check:claims` | Blocks banned claims in customer-facing copy |
| `npm run audit` | The 93-point production audit |
| `npm run verify` | All three quality gates |

Run `npm run audit` after installing — it should report **93 passed · 0 failed**.

---

## Where to go next

| You want to… | Read |
|---|---|
| Change anything | `docs/ARCHITECTURE.md` — read this first |
| Set up Firebase | `docs/ENVIRONMENT.md` |
| Deploy | `docs/DEPLOYMENT.md` |
| Go live | `docs/LAUNCH-CHECKLIST.md` |
| See audit results and open blockers | `PRODUCTION-REPORT.md` |

---

## Two things to know immediately

**1. `content/` is the single source of truth.** Every company fact, legal
sentence, product name and stated limit lives there. Components receive them and
never author them. If you are about to type the legal entity name into a `.tsx`
file, stop — it belongs in `content/company.ts`.

**2. The design system and information architecture are frozen.** Bug fixes,
accessibility work, performance work and content updates are fine. Changes to
layout, colour, type, spacing, motion or page structure require sign-off.

---

## Five open blockers before go-live

None are code. See `docs/LAUNCH-CHECKLIST.md` §A.

1. Legal review of `content/legal.ts` by an Indian financial-services lawyer
2. `grievance@loanmanagerapp.com` pointed at a monitored mailbox
3. Founder and Co-Founder names and photographs
4. Confirmed typeface licence
5. Exact brand hex values from source
