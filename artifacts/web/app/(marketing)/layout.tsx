import { COMPANY, IDENTITY, ATTRIBUTION } from "@/content/company";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";

const SITE = COMPANY.siteUrl;
const OG_DESCRIPTION = IDENTITY.does;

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
  "@id": `${SITE}/#organization`,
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
 * WebSite — a distinct entity from Organization above (a website and the
 * company that publishes it are different things), but `publisher`
 * references the same Organization node by `@id` rather than repeating it,
 * so the two resolve as one connected graph instead of two isolated blocks.
 * No SearchAction: the site has no on-site search, and declaring one that
 * doesn't exist is exactly the kind of structured-data mismatch Search
 * Console flags.
 */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@id": `${SITE}/#website`,
  "@type": "WebSite",
  name: COMPANY.brand,
  url: SITE,
  description: OG_DESCRIPTION,
  publisher: { "@id": `${SITE}/#organization` },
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
  "@id": `${SITE}/#localbusiness`,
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
  /** Mechanical translation of COMPANY.contact.hours ("Monday to Saturday,
   *  10:00–19:00 IST") — the same fact already published on /contact and
   *  in the footer, not a new claim. */
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
};

/**
 * Marketing route-group shell — everything the frozen marketing site's
 * `app/layout.tsx` used to render besides `<html>/<body>` itself. Applies
 * only to routes under `app/(marketing)/` (every existing marketing URL,
 * unchanged) — `/app/**` gets its own shell instead (`app/app/layout.tsx`).
 */
export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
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
    </>
  );
}
