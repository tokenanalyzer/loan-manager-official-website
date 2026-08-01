# Loan Manager

The public marketing website and health-checked API for Loan Manager, a
loan-facilitation (DSA) platform that connects applicants with partner banks
and NBFCs — Loan Manager itself is not a bank, not an NBFC, and does not
lend.

## Run & Operate

- `pnpm --filter @workspace/web run dev` — run the public website (port 3000)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages (runs the website's
  `verify` gate — typecheck, banned-claims guard, 93-point audit — before
  building it)
- `pnpm --filter @workspace/web run verify` — typecheck + claims guard + the
  93-point production audit for the website, on its own
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and
  Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env (website contact form): `FIREBASE_PROJECT_ID`,
  `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` — the contact form works
  and validates without these; it degrades to a WhatsApp/phone fallback
  message instead of persisting the enquiry until they're set.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Website: Next.js 16 (App Router), Tailwind v4, Framer Motion + GSAP for
  motion, Firebase Admin (server-only) for the contact form
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle) for the API server; Next's own bundler for the
  website

## Where things live

- `artifacts/web` — the public website. `content/*.ts` is the single source
  of truth for company facts, legal text and product copy — components
  never author copy directly. Design tokens (colors, type scale, motion
  easings) live in `app/globals.css` as a Tailwind v4 `@theme` block. The
  logo (`public/brand/logo.png`) is never redrawn, recoloured, or animated.
- `artifacts/api-server` — Express API, currently just `/api/healthz`.
- `artifacts/mockup-sandbox` — internal component-preview tool, not part of
  the public site.
- `lib/*` — shared packages (db, api-zod, api-client-react, api-spec).

## Architecture decisions

- The website's `verify` gate (typecheck + `check:claims`, a banned-claims
  guard, + a 93-point structural/compliance audit) runs as part of its
  `build` script, not as an npm `prebuild` lifecycle hook — this workspace's
  pnpm doesn't auto-run lifecycle hooks, so wiring it into `build` directly
  is what keeps the gate from silently stopping.
- GSAP is used in exactly one component (`ProcessTrack.tsx`) by deliberate
  design; Framer Motion (via the `Reveal`/`RevealGroup`/`RevealItem`
  primitives) is the default animation system everywhere else.

## Product

The website has 17 routes: home, services (+ 7 product detail pages),
process (+ documents checklist), technology, about (+ leadership, careers,
how-we're-paid, what-we-don't-do), partners, contact, insights (blog) and
legal (6 documents), plus a client-side EMI calculator.

## User preferences

- Keep the existing logo and color palette exactly as-is when doing visual
  work on the website — no redraws, recolors, or new brand values.
- Never fabricate content for the leadership page or the partners grid —
  both are intentional empty states until real names/photos/partners exist.

## Gotchas

- The website's `content/legal.ts` needs review by an Indian
  financial-services lawyer before go-live — treat its text as placeholder-
  accurate, not final.
- `grievance@loanmanagerapp.com` is not yet a monitored mailbox.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup,
  and package details.
- `artifacts/web/PRODUCTION-REPORT.md` has the full audit history and open
  launch blockers for the website.
