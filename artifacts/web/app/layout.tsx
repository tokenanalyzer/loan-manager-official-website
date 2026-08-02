import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { COMPANY, IDENTITY, ATTRIBUTION } from "@/content/company";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CustomCursor } from "@/components/ui/CustomCursor";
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
    title: `${COMPANY.brand} — ${COMPANY.tagline}`,
    description: IDENTITY.does,
    url: SITE,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/favicon.png" },
};

/**
 * Organization + ProfessionalService.
 * Deliberately NOT FinancialService or BankOrCreditUnion — those imply lending.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: SITE,
  logo: `${SITE}/brand/logo.png`,
  slogan: COMPANY.tagline,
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
      </body>
    </html>
  );
}
