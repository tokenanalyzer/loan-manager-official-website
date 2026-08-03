import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { COMPANY, IDENTITY, ATTRIBUTION } from "@/content/company";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Analytics } from "@/components/analytics/Analytics";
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
  // Populated only when GOOGLE_SITE_VERIFICATION is set — Next omits the
  // <meta> tag entirely when the value is undefined, so this is inert until
  // Search Console gives you a code to paste into .env.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
};

/**
 * Organization + ProfessionalService.
 * Deliberately NOT FinancialService or BankOrCreditUnion — those imply lending.
 *
 * `identifier` (the CIN) is populated only when COMPANY_CIN is set — Next
 * omits the field entirely otherwise, so this is inert until the real CIN
 * is added to the environment, with no further code change needed then.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: SITE,
  logo: `${SITE}/brand/logo.png`,
  slogan: COMPANY.tagline,
  ...(process.env.COMPANY_CIN && {
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CIN",
      value: process.env.COMPANY_CIN,
    },
  }),
  parentOrganization: {
    "@type": "Organization",
    name: COMPANY.legalName,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      addressCountry: "IN",
    },
  },
  disambiguatingDescription: ATTRIBUTION.full,
  description: IDENTITY.what,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}`,
    addressLocality: COMPANY.address.city,
    postalCode: COMPANY.address.pin,
    addressRegion: COMPANY.address.state,
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY.contact.email,
      telephone: COMPANY.contact.phone,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      contactType: "grievance redressal",
      email: COMPANY.contact.grievanceOfficer.email,
      telephone: COMPANY.contact.grievanceOfficer.phone,
      areaServed: "IN",
    },
  ],
};

/**
 * WebSite — deliberately separate from the Organization graph above.
 * No SearchAction: the site has no on-site search, and declaring one that
 * doesn't exist is exactly the kind of structured-data mismatch Search
 * Console flags.
 */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: COMPANY.brand,
  url: SITE,
  description: OG_DESCRIPTION,
  publisher: { "@type": "Organization", name: COMPANY.brand, url: SITE },
  inLanguage: "en-IN",
};

/**
 * LocalBusiness — deliberately separate from Organization+ProfessionalService
 * above, and deliberately NOT FinancialService or BankOrCreditUnion (those
 * imply lending, which this business explicitly is not). Carries the local-
 * SEO fields — NAP and areaServed — a plain Organization type doesn't.
 * No `geo` field: we do not have verified coordinates to publish, and
 * approximate ones would be a fabricated fact.
 */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.brand,
  image: `${SITE}/brand/logo.png`,
  url: SITE,
  telephone: COMPANY.contact.phone,
  email: COMPANY.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}`,
    addressLocality: COMPANY.address.city,
    postalCode: COMPANY.address.pin,
    addressRegion: COMPANY.address.state,
    addressCountry: "IN",
  },
  areaServed: ["Thane", "Mumbai", "Navi Mumbai"].map((name) => ({
    "@type": "City",
    name,
  })),
};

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
        <CustomCursor />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
