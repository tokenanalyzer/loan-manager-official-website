import type { NextConfig } from "next";

/**
 * `/app/**`'s CSP must allow the backend origin the client actually calls
 * (`lib/app/api-client.ts`'s `NEXT_PUBLIC_API_BASE_URL`, same default). In
 * production that's always `https://api.loanmanagerapp.com`, already listed
 * below explicitly. Only when a *different* origin is configured (i.e. local
 * dev pointing at `http://localhost:3001`) do we add it here too — derived
 * from the env var itself, never hardcoded, so a production build never
 * ships a CSP that references localhost.
 */
const configuredApiOrigin = (() => {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!raw) return null;
  try {
    const origin = new URL(raw).origin;
    return origin === "https://api.loanmanagerapp.com" ? null : origin;
  } catch {
    return null;
  }
})();

/**
 * script-src/connect-src/img-src carry Google Analytics 4 and Microsoft
 * Clarity's domains unconditionally. Both integrations are otherwise fully
 * gated behind env vars (see components/analytics/Analytics.tsx) and load
 * nothing when unset — but CSP is evaluated at request time, independent of
 * which env vars happen to be set, so the allowance has to exist in advance.
 * Adding the ID later must never require touching this file again.
 *
 * In Next.js, client-side (SPA) navigation from marketing pages into
 * `/app/login` retains the Document-level CSP set during initial page load.
 * To ensure authentication succeeds on the first attempt without requiring
 * a manual browser refresh, marketingCsp explicitly allows the legitimate
 * backend API and Firebase Auth origins required by the customer portal.
 */
const marketingCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://apis.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://*.googleusercontent.com",
  "font-src 'self'",
  [
    "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://api.loanmanagerapp.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
    configuredApiOrigin,
  ]
    .filter(Boolean)
    .join(" "),
  "frame-src 'self' blob: https://loan-manager-india.firebaseapp.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/**
 * `/app/**` (the customer Web App) — the marketing baseline above, plus
 * exactly what Firebase Google Sign-In needs: the Loan Manager backend
 * (connect-src: api.loanmanagerapp.com — same CORS allowlist as
 * loanmanagerapp.com/www.loanmanagerapp.com, see the main monorepo's
 * commit 3c8b193), Firebase Auth's own REST endpoints (connect-src:
 * identitytoolkit/securetoken.googleapis.com), and the Firebase project's
 * authDomain (frame-src: loan-manager-india.firebaseapp.com) for the Auth
 * SDK's internal iframe/popup-helper use.
 *
 * A complete, standalone policy (not a diff/patch of marketingCsp) — see
 * the `headers()` comment below for why that matters here.
 */
const appCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://apis.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://*.googleusercontent.com",
  "font-src 'self'",
  [
    "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://api.loanmanagerapp.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
    configuredApiOrigin,
  ]
    .filter(Boolean)
    .join(" "),
  // object-src covers <embed>/<object> — needed for the Documents page's
  // PDF preview, which loads a blob: URL into an <embed type="application/
  // pdf">. Without this, object-src falls back to default-src 'self',
  // which (unlike img-src above) does not implicitly cover blob:, so
  // Chrome's PDF plugin silently fails to load with no console error.
  // Chrome renders that embedded PDF viewer as an internal frame
  // (MimeHandlerView), so frame-src also needs blob: or Chrome blocks it
  // with an explicit "This content is blocked" placeholder.
  "object-src 'self' blob:",
  "frame-src 'self' blob: https://loan-manager-india.firebaseapp.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Belt-and-braces alongside CSP's frame-ancestors 'none' — older
  // browsers that don't parse CSP frame-ancestors still respect this.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      // Order matters and is load-bearing, not cosmetic. Verified against
      // Next's own route resolver (node_modules/next/dist/server/lib/
      // router-utils/resolve-routes.js): every matching `headers()` entry
      // is applied in array order into the same response-headers object
      // via plain `resHeaders[key] = value` assignment — a later match
      // overwrites an earlier one for the same key, so exactly one
      // Content-Security-Policy header is ever sent, never two raw header
      // lines. (That distinction matters: if a browser *did* receive two
      // separate CSP headers, it would enforce their intersection, not
      // let the second widen the first — https://www.w3.org/TR/CSP3/
      // #multiple-policies — which would have silently broken /app/**'s
      // extra origins instead of granting them. Confirmed empirically too,
      // via `next start` + curl, in the same session as this change.)
      {
        source: "/:path*",
        headers: [{ key: "Content-Security-Policy", value: marketingCsp }, ...securityHeaders],
      },
      {
        // Matches every /app/** route (including /app itself); declared
        // after the entry above so its CSP value wins there.
        source: "/app/:path*",
        headers: [{ key: "Content-Security-Policy", value: appCsp }, ...securityHeaders],
      },
    ];
  },
};

export default nextConfig;
