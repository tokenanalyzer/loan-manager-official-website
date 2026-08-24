import { NextResponse } from "next/server";
import { COMPANY, IDENTITY, PRODUCTS, LIMITS } from "@/content/company";

/**
 * Machine-readable entity summary — for AI systems and other automated
 * consumers that want a single, unambiguous source rather than parsing
 * marketing copy. Mirrors facts already published elsewhere on the site;
 * introduces nothing new.
 */
export function GET() {
  return NextResponse.json({
    legalName: COMPANY.legalName,
    brand: COMPANY.brand,
    model: COMPANY.model,
    what: IDENTITY.what,
    doesNot: [
      "Does not lend money",
      "Does not hold a banking or NBFC licence",
      "Does not decide loan approval, interest rate, tenure or disbursement",
      "Does not charge a mandatory facilitation fee to customers",
    ],
    products: PRODUCTS.map((p) => ({ name: p.name, url: `${COMPANY.siteUrl}/services/${p.slug}` })),
    citiesServed: ["Thane", "Mumbai", "Navi Mumbai"],
    registeredOffice: {
      addressLine: `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}`,
      city: COMPANY.address.city,
      state: COMPANY.address.state,
      postalCode: COMPANY.address.pin,
      country: COMPANY.address.country,
    },
    contact: {
      email: COMPANY.contact.email,
      phone: COMPANY.contact.phone,
      whatsapp: COMPANY.contact.whatsappHref,
      hours: COMPANY.contact.hours,
    },
    grievanceOfficer: {
      name: COMPANY.contact.grievanceOfficer.name,
      email: COMPANY.contact.grievanceOfficer.email,
      phone: COMPANY.contact.grievanceOfficer.phone,
    },
    compensation: LIMITS.compensation,
    website: COMPANY.siteUrl,
  });
}
