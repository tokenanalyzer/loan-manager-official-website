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

/**
 * Section — "Why trust a new company". Pre-launch: no disbursed files under
 * this brand, no customer numbers, no testimonials to point to yet. This is
 * the honest alternative — what a customer can verify about the company
 * today, drawing only on facts already published elsewhere on the site.
 * Never add a claim here that isn't independently verifiable on this site.
 */
export const WHY_TRUST_INTRO =
  "Loan Manager is a new company. The person running it is not — see Leadership. " +
  "We do not have years of customers to point to yet, so here is what you can verify about us today instead.";

export const WHY_TRUST = [
  {
    title: "A registered company, not an informal setup",
    body: `${COMPANY.legalName} is a registered private limited company, with its registered office address published in our footer and on every legal document.`,
  },
  {
    title: "Named, contactable people",
    body: "Every person accountable for this company is named on our Leadership page, along with what each one is responsible for.",
  },
  {
    title: "A published grievance route",
    body: "Every complaint has a stated escalation path, with a named grievance officer, published in full.",
  },
  {
    title: "Your data stays in India",
    body: "Customer data and documents are stored on access-controlled infrastructure in India, with every access written to an audit trail.",
  },
  {
    title: "How we are paid, published openly",
    body: LIMITS.compensation,
  },
  {
    title: "No fee charged to you",
    body: LIMITS.noCustomerFee,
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
  /** Single factual experience line. Never invented, never rounded upward. */
  experience: string | null;
}

export const LEADERSHIP: Leader[] = [
  {
    name: "Farooque Sheikh",
    role: "Founder",
    accountableFor:
      "Lender relationships, facilitation standards and the conduct of the firm.",
    photo: "/team/founder-farooque-sheikh-v2.jpg",
    experience: "10 years in loan facilitation",
  },
  {
    name: "Adil Husain",
    role: "Developer & Co-Founder",
    accountableFor:
      "The customer app, employee tools, CRM, and the security of customer data.",
    photo: "/team/developer-adil-husain-v2.jpg",
    experience: null,
  },
];

/**
 * PARTNER INSTITUTIONS — empty until real names and marks are supplied.
 *
 * `PartnerGrid` renders nothing while this is empty. Populate it and the
 * grid activates on the next deploy — no layout or component change needed.
 * Never fill this with placeholder or invented lender names.
 */
export interface Partner {
  name: string;
  logo: string;
}

export const PARTNERS: Partner[] = [];

/**
 * TESTIMONIALS — empty until a real, verifiable customer quote exists.
 *
 * `TestimonialPanel` renders nothing while this is empty. Supports a single
 * entry as well as several. Never fill this with an invented quote — a fake
 * testimonial in a lending context is a compliance problem, not a
 * placeholder.
 */
export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
  /** Optional vertical mobile-shot video, e.g. "/testimonials/name.mp4". */
  videoSrc?: string;
}

export const TESTIMONIALS: Testimonial[] = [];

/**
 * PLAY STORE — set via NEXT_PUBLIC_PLAY_STORE_URL once the listing is live.
 * Every component reading this renders a "Coming soon" state until then.
 */
export const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL || null;

/**
 * APK DOWNLOAD — set via NEXT_PUBLIC_APK_DOWNLOAD_URL for a direct download
 * link (e.g. a GitHub Release asset) while the app isn't yet on Google Play.
 * `AppSection` renders a "Download APK" button only once this is set.
 */
export const APK_DOWNLOAD_URL = process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || null;

/**
 * APP SCREENSHOTS — empty until real screenshots of the shipped app exist.
 * `AppSection` renders nothing in this slot while empty. Never fill with a
 * mockup or a screenshot of an unfinished build.
 */
export const APP_SCREENSHOTS: { src: string; alt: string }[] = [];

/**
 * PERSONAL LOAN REWARD — active. Applies only to Personal Loan, paid by
 * Loan Manager from its own payout on successful disbursement. Never paid
 * by the lender; never changes EMI, repayment or lender pricing.
 */
export const PERSONAL_LOAN_REWARD = {
  active: true,
  maxPercent: 1,
  headline: "A reward on your Personal Loan, paid by us.",
  summary:
    `On successful disbursement of a Personal Loan facilitated through ${COMPANY.brand}, we pay you a reward of up to 1% of ` +
    `the disbursed loan amount, funded entirely from our own payout — never from the lender, and never added to your loan.`,
  terms: [
    "Applies only to Personal Loan applications facilitated through Loan Manager.",
    "The reward is paid by Rectangle Consultancy and Services Pvt. Ltd. from its own facilitation payout — it is not paid, funded or reimbursed by the lending institution.",
    "The reward is calculated as up to 1% of the disbursed Personal Loan principal. The exact percentage for a given case is confirmed in writing before disbursement.",
    "Payment is conditional on successful disbursement of the loan. No reward is payable if the application is not approved or the loan is not disbursed.",
    "The reward does not increase your EMI, does not increase your total repayment, and does not change the interest rate, tenure or any other term set by the lender.",
    "The reward is separate from, and has no bearing on, the lender's approval decision or pricing.",
    "Loan Manager may modify or withdraw this reward for future applications at its discretion; terms in force at the time your application is submitted apply to your case.",
    "This reward is not a discount, rebate or reduction on your loan and must not be read as one — it is a direct payment from Loan Manager to you.",
  ],
} as const;
