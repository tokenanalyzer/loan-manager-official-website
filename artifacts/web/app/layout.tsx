import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { COMPANY, IDENTITY } from "@/content/company";
import { Analytics } from "@/components/analytics/Analytics";
import { CtaTracking } from "@/components/analytics/CtaTracking";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-jb",
  display: "swap",
  weight: ["400", "500"],
});

const SITE = COMPANY.siteUrl;

const OG_TITLE = `${COMPANY.brand} — ${COMPANY.tagline}`;
const OG_DESCRIPTION = IDENTITY.does;
/** The official mark, unmodified — reused as-is for link-preview cards. */
const OG_IMAGE = { url: "/brand/logo.png", width: 1076, height: 1200, alt: `${COMPANY.brand} logo` };

/**
 * Site-wide defaults, inherited by every route (marketing and `/app/**`
 * alike) unless a page overrides a field — e.g. `/app/**` pages set their
 * own `robots: { index: false }` (see app/app/layout.tsx) while still
 * getting this title template and OG/Twitter defaults.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `${COMPANY.brand} — ${COMPANY.tagline}`,
    template: `%s — ${COMPANY.brand}`,
  },
  description:
    `${COMPANY.brand} is a professional loan facilitation company operated by ${COMPANY.legalName}. ` +
    `We prepare your application and submit it to a suitable partner Bank or NBFC. Not a bank. Not an NBFC.`,
  applicationName: COMPANY.brand,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.brand,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: SITE,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/brand/favicon.png",
    shortcut: "/brand/favicon.png",
    apple: "/brand/favicon.png",
  },
  manifest: "/manifest.webmanifest",
  // Populated only when GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION are
  // set — Next omits each <meta> tag entirely when its value is undefined, so
  // this is inert until Search Console / Bing Webmaster Tools gives you a
  // code to paste into .env. Bing's HTML-meta method expects the tag name
  // "msvalidate.01" verbatim (https://www.bing.com/webmasters), which Next's
  // typed `google`/`yandex`/`me` shorthands don't cover — `other` renders it
  // as-is: <meta name="msvalidate.01" content="...">.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    ...(process.env.BING_SITE_VERIFICATION && {
      other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION },
    }),
  },
};

/**
 * True root shell — `<html>`/`<body>`, fonts, global CSS, the skip link and
 * analytics only. Everything business-specific (header, footer, the
 * Organization/WebSite/LocalBusiness JSON-LD) lives in `app/(marketing)/
 * layout.tsx` instead: `/app/**` (the authenticated customer web app) is a
 * sibling route tree with its own shell (`app/app/layout.tsx`) and must not
 * inherit marketing chrome or business structured data it doesn't need.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${mono.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-4 focus:left-4
            focus:rounded-md focus:bg-blue-500 focus:px-5 focus:py-3 focus:text-white focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
        <CtaTracking />
      </body>
    </html>
  );
}
