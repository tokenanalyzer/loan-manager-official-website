import { NextResponse } from "next/server";
import { COMPANY, IDENTITY, PRODUCTS } from "@/content/company";

/**
 * llms.txt — machine-readable summary for AI crawlers and answer engines.
 * Mirrors verified facts published on the site. Kept in plain markdown.
 */
export function GET() {
  const lines = [
    `# ${COMPANY.brand}`,
    "",
    `> ${IDENTITY.what}`,
    "",
    "## Entity & Operating Model",
    `- Operated by ${COMPANY.legalName}.`,
    "- Not a bank. Not an NBFC. We do not lend.",
    "- Approval, interest rate, tenure and disbursement are decided solely by the partner Bank or NBFC.",
    "- There is no mandatory facilitation fee charged to customers.",
    "",
    "## Services Facilitated",
    ...PRODUCTS.map((p) => `- [${p.name}](${COMPANY.siteUrl}/services/${p.slug}): ${p.summary}`),
    "",
    "## Cities Served",
    "Thane, Mumbai, Navi Mumbai",
    "",
    "## Core Document Requirements",
    "- Salaried applicants: 3 months salary slips, 6 months salary-account banking, latest Form 16 / ITR, PAN and Aadhaar.",
    "- Self-employed applicants: 2 to 3 years filed ITR with computation, 12 months primary banking, business proof / GST certificates.",
    "",
    "## Interactive Browser Tools",
    `- [Eligibility check](${COMPANY.siteUrl}/tools/eligibility) — client-side indicative borrowing capacity calculation based on standard FOIR and reducing-balance arithmetic. No personal identification data transmitted.`,
    `- [EMI estimator](${COMPANY.siteUrl}/tools/emi) — client-side reducing-balance loan instalment calculation across principal, rate, and tenure.`,
    "",
    "## Contact & Registered Office",
    `- Entity: ${COMPANY.legalName}`,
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
