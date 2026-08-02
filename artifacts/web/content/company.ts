/**
 * SINGLE SOURCE OF TRUTH
 *
 * Every company fact, product name, legal phrase and disclaimer on the site
 * resolves here. Web, app and CRM must never diverge — so nothing below is
 * ever restated inline in a component.
 *
 * Legal wording is reproduced from the official app documents. Presentation
 * may change; meaning may not.
 */

export const COMPANY = {
  brand: "Loan Manager",
  legalName: "Rectangle Consultancy and Services Pvt. Ltd.",
  tagline: "Smart Loans. Simple Process.",
  promise: "Your dreams. Our commitment.",
  model: "Loan facilitation / DSA (Direct Selling Agent) platform",
  /** Apex domain — the website's production host. Single source of truth
   *  for metadataBase, OpenGraph/JSON-LD URLs, sitemap.xml and robots.txt. */
  siteUrl: "https://loanmanagerapp.com",
  address: {
    line1: "Office No. B/116, 1st Floor",
    line2: "MEK Company Industrial Area",
    line3: "Pune–Mumbai Road",
    city: "Thane",
    pin: "400612",
    state: "Maharashtra",
    country: "India",
  },
  contact: {
    email: "support@loanmanagerapp.com",
    grievanceEmail: "grievance@loanmanagerapp.com",
    phone: "+91 73041 73640",
    phoneHref: "tel:+917304173640",
    whatsappHref: "https://wa.me/917304173640",
    hours: "Monday to Saturday, 10:00–19:00 IST",
    grievanceOfficer: {
      name: "Adil Hussain",
      email: "grievance@loanmanagerapp.com",
      phone: "+91 9967873413",
      phoneHref: "tel:+919967873413",
    },
  },
  legalEffective: "20 July 2026",
} as const;

/**
 * OWNERSHIP ATTRIBUTION
 *
 * Loan Manager is the customer-facing brand. Rectangle Consultancy and
 * Services Pvt. Ltd. is the legal entity that owns and operates it.
 *
 * Both facts must be visible together wherever the company identifies itself.
 * These are the only approved forms of that statement — never paraphrase, and
 * never abbreviate the legal name.
 */
export const ATTRIBUTION = {
  /** Full sentence. Footer, About, Company Information, Contact, legal pages. */
  full: `${COMPANY.brand} is a loan facilitation platform owned and operated by ${COMPANY.legalName}.`,
  /** Compact. Section footers, page sign-offs, app store copy. */
  short: `Powered by ${COMPANY.legalName}`,
  /** Inline clause, for use mid-sentence. */
  inline: `owned and operated by ${COMPANY.legalName}`,
  /** Legal-page header line. */
  legal: `These terms apply to ${COMPANY.brand}, a loan facilitation platform owned and operated by ${COMPANY.legalName}.`,
} as const;

/**
 * The canonical self-description. Used verbatim wherever the company
 * explains what it is. Do not paraphrase.
 */
export const IDENTITY = {
  what: `${COMPANY.legalName} operates ${COMPANY.brand} as a loan facilitation / DSA (Direct Selling Agent) platform. ${COMPANY.legalName} is not a lender, a bank, or a non-banking financial company (NBFC), and does not itself sanction, underwrite, or disburse loans. We connect you with partner Banks and NBFCs, who make the actual lending decision, set the loan terms, and disburse funds.`,
  does: `${COMPANY.brand} helps you find and apply for a loan without visiting multiple banks or NBFCs yourself. You submit one application, we route it to the partner lender(s) suited to your requirement, and you work directly with whichever lender approves it through to disbursement.`,
} as const;

/** Trust Layer 1 — declared limits. Never fine print. */
export const LIMITS = {
  /** Short declarative for the StatedLimit lead. */
  approvalLead: `We cannot approve your loan. Only the lender can.`,
  approval: `Submitting an application through ${COMPANY.brand} does not mean any partner lender will approve it, or approve it on the terms you requested. Approval, interest rate, tenure and all other loan terms are decided solely by the partner Bank or NBFC that reviews your application.`,
  agreement: `Once a partner lender approves your application, your loan agreement, repayment obligations, and any dispute about the loan itself are between you and that lender — not ${COMPANY.legalName}.`,
  estimateLead: `This is an estimate, not an offer.`,
  estimate: `This figure is calculated only from the values you entered and runs entirely in your browser — nothing is transmitted. Loan amount, interest rate, tenure and approval are determined solely by the lending institution.`,
  compensation: `Consistent with standard DSA practice, ${COMPANY.legalName} may receive a referral or facilitation fee from a partner lender when a loan we facilitated is disbursed. This does not change the amount you repay to the lender, and does not make us a party to your loan agreement.`,
  noCustomerFee: `There is no mandatory facilitation fee charged to customers.`,
  partners: `Partner institution names and marks are not published at this time.`,
} as const;

export const DECLARATIONS = [
  {
    title: "Not a bank.",
    body: "We hold no lending licence and take no deposits.",
  },
  {
    title: "Not an NBFC.",
    body: "A facilitation company, registered as a Direct Selling Agent.",
  },
  {
    title: "We do not lend.",
    body: "Approval, interest rate, tenure and disbursement are decided solely by the partner lender.",
  },
] as const;

export const VALUES = [
  { name: "Trust", body: "Clear terms, stated limits, honest advice." },
  { name: "Technology", body: "Our own app, employee tools and CRM. Nothing is lost." },
  { name: "Transparency", body: "How we work, and how we are paid, published openly." },
  { name: "Togetherness", body: "One named person stays with you until the process ends." },
] as const;

export type ProductSlug =
  | "home-loan"
  | "loan-against-property"
  | "business-loan"
  | "personal-loan"
  | "education-loan"
  | "vehicle-loan"
  | "balance-transfer";

export interface Product {
  slug: ProductSlug;
  name: string;
  summary: string;
  token: string;
  priority: 1 | 2;
}

/** Taxonomy matches the app exactly. */
export const PRODUCTS: Product[] = [
  {
    slug: "home-loan",
    name: "Home Loan",
    summary: "Buying, building or transferring a home.",
    token: "--color-p-home",
    priority: 1,
  },
  {
    slug: "loan-against-property",
    name: "Loan Against Property",
    summary: "Raising funds against property you already own.",
    token: "--color-p-lap",
    priority: 1,
  },
  {
    slug: "business-loan",
    name: "Business Loan",
    summary: "Working capital and business expansion.",
    token: "--color-p-business",
    priority: 2,
  },
  {
    slug: "personal-loan",
    name: "Personal Loan",
    summary: "Unsecured borrowing for personal needs.",
    token: "--color-p-personal",
    priority: 2,
  },
  {
    slug: "education-loan",
    name: "Education Loan",
    summary: "Funding study in India or abroad.",
    token: "--color-p-education",
    priority: 2,
  },
  {
    slug: "vehicle-loan",
    name: "Vehicle Loan",
    summary: "Purchasing a new or used vehicle.",
    token: "--color-p-vehicle",
    priority: 2,
  },
  {
    slug: "balance-transfer",
    name: "Balance Transfer",
    summary:
      "Moving an existing loan to another lender — including the costs nobody mentions.",
    token: "--color-p-home",
    priority: 2,
  },
];

export const PROCESS = [
  {
    n: "01",
    title: "Understand",
    body: "We establish what you need, what you earn and what you own — before a single document is collected.",
    duration: "1–2 days",
  },
  {
    n: "02",
    title: "Prepare",
    body: "Documents verified and organised against each lender's current criteria. This is the stage that prevents rejections.",
    duration: "3–7 days",
  },
  {
    n: "03",
    title: "Submit",
    body: "Your file goes to the partner Bank or NBFC suited to your profile. One application, prepared properly.",
    duration: "1–2 days",
  },
  {
    n: "04",
    title: "Support",
    body: "We stay with you through queries, valuation and sanction until the lender completes the process.",
    duration: "Varies by lender",
  },
] as const;

/** Section 05 — what wins bank partnerships and convinces investors. */
export const RIGOUR = [
  {
    label: "FILE PREPARATION",
    title: "Every file is checked before it is submitted",
    body: "Documents are verified for completeness and internal consistency against the receiving lender's current criteria. Most rejections are preparation failures, not eligibility failures.",
  },
  {
    label: "ACCESS CONTROL",
    title: "Staff access is limited and recorded",
    body: "Access to customer documents is restricted to employees assigned to that application and administrators. Every access is written to an audit trail.",
  },
  {
    label: "DATA RESIDENCY",
    title: "Customer data rests in India",
    body: "Application data and documents are stored on access-controlled infrastructure in the Mumbai region (asia-south1).",
  },
  {
    label: "CONSENT",
    title: "Consent is explicit and revocable",
    body: "Marketing communication and data-processing consent are managed separately, never bundled, and can be withdrawn from within the app at any time.",
  },
] as const;

export const LEGAL_DOCS = [
  { title: "Privacy Policy", href: "/legal/privacy-policy" },
  { title: "Terms & Conditions", href: "/legal/terms" },
  { title: "Loan Facilitation Disclaimer", href: "/legal/disclaimer" },
  { title: "Customer Consent", href: "/legal/customer-consent" },
  { title: "Data Deletion Policy", href: "/legal/data-deletion" },
  { title: "Company Information", href: "/legal/company-information" },
  { title: "Grievance Redressal", href: "/legal/grievance-redressal" },
] as const;

/**
 * Leadership. Photographs supplied by the company.
 * `photo: null` renders a designed empty state — never a stock substitute.
 */
export interface Leader {
  name: string;
  role: string;
  accountableFor: string;
  photo: string | null;
}

export const LEADERSHIP: Leader[] = [
  {
    name: "Farooque Sheikh",
    role: "Founder",
    accountableFor:
      "Lender relationships, facilitation standards and the conduct of the firm.",
    photo: "/team/founder-farooque-sheikh-v2.jpg",
  },
  {
    name: "Adil Husain",
    role: "Developer & Co-Founder",
    accountableFor:
      "The customer app, employee tools, CRM, and the security of customer data.",
    photo: "/team/developer-adil-husain-v2.jpg",
  },
];
