import { NextResponse } from "next/server";
import { COMPANY, IDENTITY, PRODUCTS } from "@/content/company";

/**
 * llms.txt — an emerging, unofficial convention (llmstxt.org) for giving AI
 * crawlers and answer engines a clean, citable summary instead of having to
 * parse marketing copy. Mirrors facts already published on the site and at
 * /about/summary; introduces nothing new. Kept in plain markdown per the
 * convention rather than JSON.
 */
export function GET() {
  const lines = [
    `# ${COMPANY.brand}`,
    "",
    `> ${IDENTITY.what}`,
    "",
    "## What this is",
    "- Not a bank. Not an NBFC. We do not lend.",
    "- Approval, interest rate, tenure and disbursement are decided solely by the partner Bank or NBFC.",
    "- There is no mandatory facilitation fee charged to customers.",
    "",
    "## Products",
    ...PRODUCTS.map((p) => `- [${p.name}](${COMPANY.siteUrl}/services/${p.slug}): ${p.summary}`),
    "",
    "## Cities served",
    "Thane, Mumbai, Navi Mumbai",
    "",
    "## Tools",
    `- [Eligibility check](${COMPANY.siteUrl}/tools/eligibility) — runs entirely in the browser, nothing transmitted until the user chooses to continue on WhatsApp.`,
    `- [EMI estimator](${COMPANY.siteUrl}/tools/emi) — runs entirely in the browser.`,
    "",
    "## Contact",
    `- Email: ${COMPANY.contact.email}`,
    `- Phone: ${COMPANY.contact.phone}`,
    `- Registered office: ${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}, ${COMPANY.address.city} ${COMPANY.address.pin}, ${COMPANY.address.state}, ${COMPANY.address.country}`,
    "",
    "## Machine-readable summary",
    `${COMPANY.siteUrl}/about/summary`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
