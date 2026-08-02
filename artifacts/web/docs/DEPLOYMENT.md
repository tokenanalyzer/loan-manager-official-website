# Deployment Guide — Vercel

Next.js 15 App Router, statically generated. Deployment is straightforward; the
decisions that matter are region, domain and secrets.

---

## 1. First deployment

### 1.1 Import

1. [vercel.com/new](https://vercel.com/new) → import the Git repository
2. Framework preset: **Next.js** (auto-detected)
3. Build command: `npm run build` — leave as default
4. Output directory: leave as default
5. Node.js version: **22.x**

### 1.2 Environment variables

Project → **Settings → Environment Variables**. Add all three to
**Production, Preview and Development**:

| Name | Value | Type |
|---|---|---|
| `FIREBASE_PROJECT_ID` | your project id | Plain |
| `FIREBASE_CLIENT_EMAIL` | service account email | Plain |
| `FIREBASE_PRIVATE_KEY` | the key, quoted, with `\n` | **Sensitive** |

Mark the private key **Sensitive** so it cannot be read back from the dashboard.

See `docs/ENVIRONMENT.md` for the exact key format — this is the most common
deployment failure.

### 1.3 Region

**Settings → Functions → Function Region: `Bombay, India (bom1)`**

The only server work is the enquiry server action writing to Firestore in
`asia-south1`. Running the function in Mumbai keeps that write in-region and
avoids a round trip to Washington.

Static pages are served from the global edge network regardless.

### 1.4 Deploy

Push to `main`. CI runs typecheck → claims guard → 93-point audit → lint →
build. Vercel deploys only if all gates pass.

---

## 2. Domain

### 2.1 Add

Project → **Settings → Domains**.

Add both, with `www` as primary and the apex redirecting to it (or the reverse —
be consistent, the canonical URLs in `app/layout.tsx` assume `www`):

```
www.loanmanagerapp.com     ← primary
loanmanagerapp.com         → 308 redirect to www
```

**If you use a different production domain, update `SITE` in
`app/layout.tsx` and `app/sitemap.ts` before launch.** Canonicals and the
sitemap are built from that constant.

### 2.2 DNS

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

TLS is issued automatically. Confirm HTTPS resolves before announcing the site.

### 2.3 HSTS

`Strict-Transport-Security` with `preload` is already set in
`next.config.ts`. Only submit to the [HSTS preload list](https://hstspreload.org)
once you are certain every subdomain will serve HTTPS permanently — **preload
removal takes months**.

---

## 3. Headers and caching

Security headers ship from `next.config.ts` — CSP, HSTS, `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`. No Vercel configuration is needed.

Caching is handled by Next.js. Static pages are immutable and served from the
edge; do not add cache rules that would override this.

**If you later add analytics or a chat widget, the CSP will block it.** Add the
origin to `script-src` and `connect-src` in `next.config.ts` deliberately —
never widen it to `*`.

---

## 4. Preview deployments

Every pull request gets a preview URL with the full CI suite plus Lighthouse CI.

**Protect previews:** Settings → Deployment Protection → **Vercel Authentication**
for Preview. An unprotected preview of a financial site is indexable by accident
and confusing to anyone who finds it.

---

## 5. Post-deployment verification

Run against the production URL:

```bash
# Security headers
curl -sI https://www.loanmanagerapp.com | grep -iE 'strict-transport|content-security|x-content-type|referrer-policy'

# Sitemap — expect 31 URLs
curl -s https://www.loanmanagerapp.com/sitemap.xml | grep -c '<loc>'

# robots
curl -s https://www.loanmanagerapp.com/robots.txt

# Canonical on a dynamic route
curl -s https://www.loanmanagerapp.com/services/home-loan | grep -o '<link rel="canonical"[^>]*>'

# Structured data must not imply lending
curl -s https://www.loanmanagerapp.com | grep -o 'FinancialService\|BankOrCreditUnion' || echo "OK — no lending schema"
```

Then, manually:

1. Submit a real enquiry → confirm it lands in Firestore and the CRM
2. Open `/legal/privacy-policy` → print preview → confirm it prints cleanly
3. Keyboard-only pass on the homepage and one service page
4. Load on a real mid-range Android over 4G

---

## 6. Search Console and Analytics

**After** launch and after confirming the site is correct:

1. Google Search Console → add `www.loanmanagerapp.com`
2. Verify via DNS TXT
3. Submit `https://www.loanmanagerapp.com/sitemap.xml`
4. Confirm no pages are excluded unexpectedly

**Analytics:** if you add any, it must be consent-gated and must not receive
PII. The CSP will block it until you add the origin explicitly. Vercel Analytics
is the lowest-friction option and sets no cookies.

---

## 7. Rollback

Vercel keeps every deployment.

**Deployments → select the last known-good → Promote to Production.**

Rollback takes seconds and requires no rebuild. If an enquiry-related bug is
suspected, roll back **first** and investigate afterwards — a broken form on a
lead-generating site costs more than the debugging time.

---

## 8. Monitoring

Minimum viable, all free:

| What | How |
|---|---|
| Uptime | Vercel deployment notifications, or an external ping on `/` |
| Errors | Vercel → Logs → Runtime, filtered to the enquiry action |
| Enquiry volume | Firestore `enquiries` count — a sudden drop to zero means the form is broken |
| Core Web Vitals | Vercel Speed Insights, or Search Console → Core Web Vitals |

**Set one alert:** zero enquiries in 24 hours during business hours. It is the
single most useful signal that something has silently broken.

---

## 9. What not to do

- Do not add `output: 'export'` — the enquiry server action requires a runtime
- Do not move the function region away from `bom1`
- Do not widen the CSP to `*`
- Do not disable the CI gates to ship faster; they are the reason the standards hold
- Do not deploy with a service account that has Owner or Editor
