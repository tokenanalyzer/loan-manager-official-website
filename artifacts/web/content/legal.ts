import { COMPANY } from "./company";

/**
 * LEGAL DOCUMENTS
 *
 * Reproduced from the official Loan Manager app documents. Presentation is
 * redesigned; meaning is not changed. The app fetches the same records, so
 * web and app can never drift apart.
 *
 * Any amendment requires legal review and a new effective date.
 */

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  slug: string;
  title: string;
  /** One-sentence plain-language summary. Never replaces the text below it. */
  summary: string;
  effective: string;
  version: string;
  sections: LegalSection[];
}

const E = COMPANY.legalName;
const B = COMPANY.brand;

export const LEGAL: Record<string, LegalDoc> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary:
      "What we collect, why we collect it, who we share it with, and how to have it removed.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "Who we are",
        body: [
          `${E} operates ${B} as a loan facilitation / DSA (Direct Selling Agent) platform. ${E} is not a lender, a bank, or a non-banking financial company (NBFC), and does not itself sanction, underwrite, or disburse loans. We connect you with partner Banks and NBFCs, who make the actual lending decision, set the loan terms, and disburse funds.`,
        ],
      },
      {
        heading: "Information we collect",
        body: [
          "To process a loan facilitation request, we collect: your phone number (used to sign in via OTP); identity and address details you provide, including PAN and Aadhaar (Aadhaar is stored as a one-way hash plus the last 4 digits only — we never store the full Aadhaar number); employment and income details; the documents you upload (e.g. ID proof, income proof, and other documents a specific loan category requires); and basic device/usage information needed to operate the app securely.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "We use your information to create and manage your account, evaluate and route your loan application, verify the documents you submit, communicate with you about your application's status, and meet our own legal and record-keeping obligations as a facilitation platform.",
        ],
      },
      {
        heading: "Sharing with partner Banks and NBFCs",
        body: [
          `Because ${E} facilitates rather than lends, your application data and documents are shared with the partner Bank(s) or NBFC(s) best matched to your request, solely so they can evaluate and decide on your loan. We do not sell your personal information to third parties for their own marketing purposes.`,
        ],
      },
      {
        heading: "Data security",
        body: [
          "Uploaded documents and application data are stored using access-controlled infrastructure. Staff access to your documents is limited to employees assigned to your application and administrators, and every access is recorded in an audit trail.",
        ],
      },
      {
        heading: "Your choices and rights",
        body: [
          "You can review and update your profile at any time under Profile › Edit profile, manage marketing-communication and data-processing consent under Profile › Privacy settings, and request deletion of your account under Profile › Privacy settings › Request account deletion. See our Data Deletion Policy for what happens after a deletion request.",
        ],
      },
      {
        heading: "Data retention",
        body: [
          "We retain application, loan, and communication records for as long as your account is active and for a further period afterward where required to meet legal, regulatory, or accounting obligations.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this Privacy Policy from time to time. Material changes will be reflected by a new effective date above.",
        ],
      },
      {
        heading: "Contact us",
        body: [
          `Questions about this policy or your data can be sent to ${COMPANY.contact.email}, or via Profile › Help Center › Contact support.`,
        ],
      },
    ],
  },

  terms: {
    slug: "terms",
    title: "Terms & Conditions",
    summary:
      "The terms on which you use this service, and the limits of our responsibility as a facilitator.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "Acceptance of these terms",
        body: [
          `By creating an account or submitting a loan application through ${B}, you agree to these Terms & Conditions, our Privacy Policy, and our Loan Facilitation Disclaimer.`,
        ],
      },
      {
        heading: "What this service is",
        body: [
          `${E} operates ${B} as a loan facilitation / DSA (Direct Selling Agent) platform. ${E} is not a lender, a bank, or a non-banking financial company (NBFC), and does not itself sanction, underwrite, or disburse loans. We connect you with partner Banks and NBFCs, who make the actual lending decision, set the loan terms, and disburse funds.`,
        ],
      },
      {
        heading: "Eligibility",
        body: [
          "You must be at least 18 years old and legally capable of entering into a binding agreement to use this service.",
        ],
      },
      {
        heading: "Your account",
        body: [
          "You are responsible for the accuracy of the information and documents you submit, and for keeping access to your account secure. Providing false or misleading information may result in your application being rejected or your account being suspended.",
        ],
      },
      {
        heading: "The facilitation process",
        body: [
          "When you submit a loan application, we route it to one or more partner Banks/NBFCs for evaluation. We do not guarantee that any partner lender will approve your application, and we do not control the interest rate, tenure, fees, or other terms a partner lender offers — those are set by the lender and form an agreement directly between you and them.", /* claims-ok */
        ],
      },
      {
        heading: "Fees",
        body: [
          `Any facilitation fee charged by ${E}, or any fee charged separately by a partner lender, will be disclosed to you before you proceed with that lender's offer.`,
        ],
      },
      {
        heading: "Personal Loan reward",
        body: [
          `On successful disbursement of a Personal Loan facilitated through ${B}, ${E} pays you a reward of up to 1% of the disbursed loan amount. This reward is funded entirely from ${E}'s own facilitation payout — it is never paid, funded or reimbursed by the lending institution.`,
          "This reward applies only to Personal Loan applications. It is not available on any other product on this site.",
          "The exact percentage applicable to your case, and the stage at which it is paid, is confirmed to you in writing once your loan is sanctioned. Payment is conditional on successful disbursement; no reward is payable if the application is not approved or the loan is not disbursed.",
          "The reward does not increase your EMI, does not increase your total repayment, and does not change the interest rate, tenure, processing fee or any other term set by the lender. It has no bearing on, and does not influence, the lender's approval decision or pricing.",
          `${E} may modify or withdraw this reward for future applications at its discretion. The terms in force on the date your application is submitted apply to your case, regardless of later changes.`,
          "This reward is a direct payment from us to you. It is not a discount, rebate or reduction on your loan, and must not be read or advertised as one.",
        ],
      },
      {
        heading: "Prohibited use",
        body: [
          "You agree not to use this service to submit fraudulent applications or documents, impersonate another person, or interfere with the platform's normal operation.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          `As a facilitator, ${E} is not responsible for a partner lender's decision to approve, reject, or set terms for your loan, or for that lender's own conduct once you are dealing with them directly.`,
        ],
      },
      {
        heading: "Termination",
        body: [
          "You may stop using the service at any time and request account deletion under Profile › Privacy settings. We may suspend or terminate access for violation of these terms.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of India, without regard to conflict-of-law principles.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these terms from time to time. Material changes will be reflected by a new effective date above.",
        ],
      },
      {
        heading: "Contact us",
        body: [`Questions about these terms can be sent to ${COMPANY.contact.email}.`],
      },
    ],
  },

  disclaimer: {
    slug: "disclaimer",
    title: "Loan Facilitation Disclaimer",
    summary:
      "The single most important page on this site: we facilitate, we do not lend, and we decide nothing.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "We are a facilitator, not a lender",
        body: [
          `${E} operates ${B} as a loan facilitation / DSA (Direct Selling Agent) platform. ${E} is not a lender, a bank, or a non-banking financial company (NBFC), and does not itself sanction, underwrite, or disburse loans. We connect you with partner Banks and NBFCs, who make the actual lending decision, set the loan terms, and disburse funds.`,
        ],
      },
      {
        heading: "No guarantee of approval", /* claims-ok */
        body: [
          `Submitting an application through ${B} does not guarantee that any partner lender will approve it, or approve it on the terms you requested. Approval, interest rate, tenure, and all other loan terms are decided solely by the partner Bank or NBFC that reviews your application.`, /* claims-ok */
        ],
      },
      {
        heading: "Your agreement is with the lender",
        body: [
          `Once a partner lender approves your application, your loan agreement, repayment obligations, and any dispute about the loan itself are between you and that lender — not ${E}.`,
        ],
      },
      {
        heading: "How we may be compensated",
        body: [
          `Consistent with standard DSA (Direct Selling Agent) practice, ${E} may receive a referral or facilitation fee from a partner lender when a loan we facilitated is disbursed. This does not change the amount you repay to the lender, and does not make us a party to your loan agreement.`,
        ],
      },
      {
        heading: "Data shared for facilitation",
        body: [
          "To facilitate your application, we share the details and documents you submit with the partner lender(s) evaluating it. See our Privacy Policy for the full picture of how your data is used and shared.",
        ],
      },
      {
        heading: "Questions about this disclaimer",
        body: [
          `If anything here is unclear, contact us at ${COMPANY.contact.email} before submitting an application.`,
        ],
      },
    ],
  },

  "customer-consent": {
    slug: "customer-consent",
    title: "Customer Consent",
    summary:
      "What you consent to when you submit an application, and how to withdraw it.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "Consent to process your application",
        body: [
          `By submitting a loan application, you consent to ${E} collecting, processing, and sharing your application details and documents with the partner Bank(s)/NBFC(s) we route your application to, solely for the purpose of evaluating that application. See our Privacy Policy and Loan Facilitation Disclaimer for the full detail on how this works.`,
        ],
      },
      {
        heading: "Consent to be contacted about your application",
        body: [
          "You consent to being contacted by phone call, SMS, WhatsApp, or email regarding your account and any active application — for example, a document re-upload request, a status update, or a question from the partner lender. This service-related contact is necessary to process your application and is not something you can opt out of while an application is active.",
        ],
      },
      {
        heading: "Marketing communications are separate and optional",
        body: [
          `Promotional messages about new offers or products are governed by a separate, opt-in "Marketing communications" toggle under Profile › Privacy settings. Turning it off stops promotional messages without affecting service-related contact about an active application.`,
        ],
      },
      {
        heading: "Data processing consent",
        body: [
          "Profile › Privacy settings also records your acceptance of our data processing policy (described in full in our Privacy Policy) with a timestamp. You can review that acceptance record at any time in the same place.",
        ],
      },
      {
        heading: "Withdrawing consent",
        body: [
          `You can turn off marketing communications at any time under Profile › Privacy settings. Because service-related contact and data sharing with a partner lender are necessary to process an active application, withdrawing that consent generally means withdrawing the application itself — contact ${COMPANY.contact.email} if you want to do this.`,
        ],
      },
    ],
  },

  "data-deletion": {
    slug: "data-deletion",
    title: "Data Deletion Policy",
    summary:
      "How to request deletion of your account, what happens next, and what we are required to keep.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "How to request deletion",
        body: [
          "Go to Profile › Privacy settings › Request account deletion. This records a deletion request — it does not delete anything immediately.",
        ],
      },
      {
        heading: "What happens after you request deletion",
        body: [
          "Our team reviews and follows up on every deletion request before anything is removed, since active loan applications or loans may need to be resolved first. This can take some time if you have an active application or loan in progress.",
        ],
      },
      {
        heading: "What we retain even after deletion",
        body: [
          "Some records — for example, completed loan and payment history, and audit logs of staff access to your documents — may be retained after your account is deleted where we are legally or regulatorily required to keep them, for the period required by that obligation.",
        ],
      },
      {
        heading: "Documents shared with a partner lender",
        body: [
          "If your application was already shared with a partner Bank/NBFC before your deletion request, that lender's own retention of the data they received is governed by their policy, not ours — contact them directly if your loan was disbursed through them.",
        ],
      },
      {
        heading: "Questions",
        body: [
          `Contact ${COMPANY.contact.email} with any questions about a deletion request already in progress.`,
        ],
      },
    ],
  },

  "company-information": {
    slug: "company-information",
    title: "Company Information",
    summary: "Who operates Loan Manager, from where, and how to reach us.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "Who we are",
        body: [
          `${E} operates ${B} as a loan facilitation / DSA (Direct Selling Agent) platform. ${E} is not a lender, a bank, or a non-banking financial company (NBFC), and does not itself sanction, underwrite, or disburse loans. We connect you with partner Banks and NBFCs, who make the actual lending decision, set the loan terms, and disburse funds.`,
        ],
      },
      {
        heading: "What we do",
        body: [
          `${B} helps you find and apply for a loan without visiting multiple banks or NBFCs yourself. You submit one application, we route it to the partner lender(s) best suited to your request, and you work directly with whichever lender approves it through to disbursement.`,
        ],
      },
      {
        heading: "Registered office",
        body: [
          `${COMPANY.address.line1}`,
          `${COMPANY.address.line2}`,
          `${COMPANY.address.line3}`,
          `${COMPANY.address.city} – ${COMPANY.address.pin}`,
          `${COMPANY.address.state}, ${COMPANY.address.country}`,
        ],
      },
      {
        heading: "Grievance officer",
        body: [
          COMPANY.contact.grievanceOfficer.name,
          `Email: ${COMPANY.contact.grievanceOfficer.email}`,
          `Phone: ${COMPANY.contact.grievanceOfficer.phone}`,
        ],
      },
      {
        heading: "Get in touch",
        body: [
          `Email ${COMPANY.contact.email} or call ${COMPANY.contact.phone}, or use Profile › Help Center › Contact support from within the app. ${COMPANY.contact.hours}.`,
        ],
      },
    ],
  },

  "grievance-redressal": {
    slug: "grievance-redressal",
    title: "Grievance Redressal",
    summary:
      "How to raise a complaint, who handles it, and what happens at each stage.",
    effective: COMPANY.legalEffective,
    version: "1.0",
    sections: [
      {
        heading: "Grievance officer",
        body: [
          COMPANY.contact.grievanceOfficer.name,
          `Email: ${COMPANY.contact.grievanceOfficer.email}`,
          `Phone: ${COMPANY.contact.grievanceOfficer.phone}`,
          `Complaints relating to ${B} may be sent to the grievance officer above. Please include your registered phone number and a description of the issue.`,
        ],
      },
      {
        heading: "Stage one — acknowledgement",
        body: [
          "Every complaint is acknowledged in writing, with a reference number you can quote in any follow-up.",
        ],
      },
      {
        heading: "Stage two — investigation and response",
        body: [
          "The grievance officer reviews the file, the communication history and the audit trail, and responds with findings and any action taken.",
        ],
      },
      {
        heading: "Complaints about a lender's decision or conduct",
        body: [
          `Where a complaint concerns a partner lender's decision, terms, or conduct after you began dealing with them directly, that matter lies with the lender and their own grievance mechanism, not with ${E}. We will tell you clearly when this is the case and provide the details we hold to help you escalate.`,
        ],
      },
      {
        heading: "Contact",
        body: [
          `${COMPANY.contact.grievanceOfficer.email} · ${COMPANY.contact.grievanceOfficer.phone}`,
        ],
      },
    ],
  },
};

export const LEGAL_SLUGS = Object.keys(LEGAL);
