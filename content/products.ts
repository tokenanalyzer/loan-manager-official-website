import type { ProductSlug } from "./company";

export interface ProductDetail {
  slug: ProductSlug;
  name: string;
  /** Honest, outcome-neutral one-liner used as the page lede. */
  statement: string;
  suits: string[];
  doesNotSuit: string[];
  /** What the LENDER assesses. Never framed as our assessment. */
  assessment: { title: string; body: string }[];
  /** The block no competitor writes. Highest-value content on the page. */
  failures: { title: string; body: string }[];
  documents: { group: string; items: string[] }[];
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
}

export const PRODUCT_DETAIL: Record<ProductSlug, ProductDetail> = {
  "home-loan": {
    slug: "home-loan",
    name: "Home Loan",
    statement:
      "For buying, building or transferring a home. Usually the largest financial decision a family makes, and the one where a badly prepared file costs the most time.",
    suits: [
      "You have identified a property, or expect to within a few months",
      "Your income is documented and consistent across the last two to three years",
      "You want an independent view of which institution suits your profile",
    ],
    doesNotSuit: [
      "You need funds within days — home loan processing is measured in weeks",
      "The property title is disputed or the chain of ownership is incomplete",
      "You are looking to borrow against a property you already own — see Loan Against Property",
    ],
    assessment: [
      {
        title: "Income stability and its documentation",
        body: "Lenders read consistency, not just the total. Salaried applicants are assessed on salary slips, Form 16 and bank credits; self-employed applicants on ITR, computation and banking turnover.",
      },
      {
        title: "Credit history and existing obligations",
        body: "Existing EMIs reduce the amount a lender is willing to extend. Recent enquiries, settled accounts and overdue amounts are all visible to the lender.",
      },
      {
        title: "Property title, approvals and valuation",
        body: "The chain of title, the approved building plan, occupancy or commencement certificates and the lender's own valuation all bear on the sanctioned amount.",
      },
      {
        title: "Age, tenure and repayment capacity",
        body: "Tenure is generally limited by the applicant's age at maturity. This directly affects the EMI and therefore the amount that can be serviced.",
      },
    ],
    failures: [
      {
        title: "Income documents that contradict each other",
        body: "Salary slips that do not reconcile with bank credits, or ITR that does not match the computation sheet. This is the single most common reason a file is returned.",
      },
      {
        title: "Property papers with an incomplete title chain",
        body: "A missing link in previous ownership, or an unreleased earlier mortgage, will stop a file at the legal verification stage regardless of the applicant's income.",
      },
      {
        title: "Applying before the credit report is clean",
        body: "An overdue account, or a settled entry not yet reflected as closed, is far cheaper to resolve before submission than after a rejection.",
      },
      {
        title: "Multiple simultaneous applications",
        body: "Applying to several lenders at once creates a visible pattern of enquiries. It rarely improves the outcome and often weakens it.",
      },
    ],
    documents: [
      {
        group: "Identity and address",
        items: ["PAN card", "Aadhaar or passport", "Recent utility bill or rent agreement", "Passport-size photographs"],
      },
      {
        group: "Income — salaried",
        items: ["Salary slips, last 3 months", "Form 16, last 2 years", "Bank statements, last 6 months", "Employment confirmation letter"],
      },
      {
        group: "Income — self-employed",
        items: ["ITR with computation, last 3 years", "Audited financials, last 2 years", "Bank statements, last 12 months", "Business registration or GST certificate"],
      },
      {
        group: "Property",
        items: ["Agreement to sell or allotment letter", "Approved building plan", "Chain of title documents", "Encumbrance certificate", "Latest property tax receipt"],
      },
    ],
    faqs: [
      {
        q: "Does Loan Manager decide my loan amount?",
        a: "No. The lending institution decides the amount, the interest rate, the tenure and whether to approve at all. We prepare and submit your application to the institution suited to your profile.",
      },
      {
        q: "Do you charge me a fee?",
        a: "There is no mandatory facilitation fee charged to customers. We are compensated by the partner lender when a loan we facilitated is disbursed.",
      },
      {
        q: "How long does a home loan take?",
        a: "Preparation typically takes three to seven days once documents are available. What happens after submission is the lender's process, and its duration is theirs to determine.",
      },
      {
        q: "Can I apply if I am self-employed?",
        a: "Yes. Non-salaried income is assessed differently, which is exactly why preparation matters. We organise ITR, banking and business documentation so the file is read the way it should be.",
      },
    ],
    seo: {
      title: "Home Loan",
      description:
        "Home loan facilitation by Loan Manager. We prepare your application and submit it to a suitable partner Bank or NBFC. Approval, rate and tenure are decided by the lender.",
    },
  },

  "loan-against-property": {
    slug: "loan-against-property",
    name: "Loan Against Property",
    statement:
      "For raising funds against property you already own. Frequently the right product for self-employed borrowers whose income does not fit a salary slip.",
    suits: [
      "You own residential or commercial property with clear title",
      "You need a larger amount or longer tenure than an unsecured loan allows",
      "Your income is genuine but documented in a non-standard way",
    ],
    doesNotSuit: [
      "The property is under an existing mortgage that cannot be released or transferred",
      "Not all co-owners are willing to be part of the application",
      "You need the funds immediately — valuation and legal verification take time",
    ],
    assessment: [
      {
        title: "Property valuation and marketability",
        body: "The lender commissions its own valuation. The sanctioned amount is a proportion of that valuation, not of your expectation of market price.",
      },
      {
        title: "Business income across banking and ITR",
        body: "Lenders reconcile declared income against banking turnover. Where the two do not agree, the lower figure generally governs.",
      },
      {
        title: "Title clarity and existing encumbrance",
        body: "Clear, marketable title is the foundation of the product. Any existing charge must be identified and dealt with before submission.",
      },
      {
        title: "Stated end use of funds",
        body: "Lenders ask what the funds are for. A clearly stated, permissible purpose strengthens the file.",
      },
    ],
    failures: [
      {
        title: "Banking turnover that does not reconcile with ITR",
        body: "The most common reason a self-employed LAP file is declined. It is usually fixable, but only before submission.",
      },
      {
        title: "Property held jointly without all owners applying",
        body: "Every owner on the title must be party to the application. Discovering this after submission costs weeks.",
      },
      {
        title: "Valuation expectations set far above market",
        body: "The lender's valuer, not the applicant, sets the figure the sanction is calculated from.",
      },
      {
        title: "Unresolved earlier mortgage on the title",
        body: "A previous loan that was repaid but never formally released will halt legal verification.",
      },
    ],
    documents: [
      {
        group: "Identity and address",
        items: ["PAN card", "Aadhaar or passport", "Recent utility bill", "Passport-size photographs"],
      },
      {
        group: "Income and business",
        items: ["ITR with computation, last 3 years", "Audited financials, last 2 years", "Bank statements, last 12 months, all accounts", "GST returns where applicable", "Business registration or licence"],
      },
      {
        group: "Property",
        items: ["Complete chain of title documents", "Encumbrance certificate", "Approved plan and occupancy certificate", "Latest property tax receipt", "Existing loan statement, if any"],
      },
    ],
    faqs: [
      {
        q: "How much can I raise against my property?",
        a: "That is determined by the lending institution, based on its own valuation and its assessment of your repayment capacity. We cannot and do not assess eligibility.",
      },
      {
        q: "Is commercial property accepted?",
        a: "Many partner institutions accept commercial property, though terms differ from residential. The receiving lender determines what it will accept.",
      },
      {
        q: "My income is not salaried. Is that a problem?",
        a: "No. It means the file needs to be prepared properly — ITR, computation and banking presented so they reconcile. That preparation is the service.",
      },
    ],
    seo: {
      title: "Loan Against Property",
      description:
        "Loan Against Property facilitation by Loan Manager. Professional file preparation for self-employed and business borrowers. The lender decides approval and terms.",
    },
  },

  "business-loan": {
    slug: "business-loan",
    name: "Business Loan",
    statement:
      "For working capital, equipment and expansion. Assessed primarily on the health and consistency of the business rather than on personal income alone.",
    suits: [
      "The business has a documented operating history",
      "Banking turnover reflects genuine trading activity",
      "You need funds for a defined business purpose",
    ],
    doesNotSuit: [
      "The business has been trading for under a year",
      "Banking activity does not reflect the declared turnover",
      "You are seeking funds for personal use — see Personal Loan",
    ],
    assessment: [
      { title: "Vintage and continuity", body: "How long the business has traded, and whether that trading has been continuous." },
      { title: "Banking turnover and conduct", body: "Average balances, credit frequency, and whether cheques or mandates have been returned." },
      { title: "Declared income and tax filings", body: "ITR and GST filings are read together with banking. Consistency matters more than magnitude." },
      { title: "Existing obligations", body: "Current facilities across all lenders are visible and reduce available headroom." },
    ],
    failures: [
      { title: "Returned cheques or mandate failures", body: "Even a small number in the recent past weigh heavily on a business file." },
      { title: "GST filings inconsistent with declared turnover", body: "Lenders reconcile these directly. Discrepancies are difficult to explain after submission." },
      { title: "Banking spread across accounts not disclosed", body: "Partial banking gives an incomplete picture and often produces a lower assessment than the full picture would." },
    ],
    documents: [
      { group: "Identity and business", items: ["PAN — individual and entity", "Aadhaar of proprietors or directors", "Business registration, GST certificate", "Partnership deed or MOA and AOA"] },
      { group: "Financial", items: ["ITR with computation, last 2–3 years", "Audited financials, last 2 years", "Bank statements, last 12 months, all accounts", "GST returns, last 12 months"] },
    ],
    faqs: [
      { q: "Is collateral required?", a: "That depends on the amount, the product and the lending institution. Both secured and unsecured structures exist; the lender determines what it requires." },
      { q: "How quickly can funds be arranged?", a: "We can prepare and submit a complete file quickly. The lender's assessment and disbursement timeline is set by the lender, and we will not promise a date we do not control." },
    ],
    seo: {
      title: "Business Loan",
      description:
        "Business loan facilitation by Loan Manager. We prepare and submit your application to a suitable partner Bank or NBFC. The lender decides approval and terms.",
    },
  },

  "personal-loan": {
    slug: "personal-loan",
    name: "Personal Loan",
    statement:
      "Unsecured borrowing for personal requirements. No security is offered, so the assessment rests almost entirely on income and credit conduct.",
    suits: [
      "You have a documented, regular income",
      "Your credit conduct over recent years has been clean",
      "The requirement is modest relative to your income",
    ],
    doesNotSuit: [
      "You need a large amount — a secured product will generally serve you better",
      "You are consolidating debt without addressing the underlying position",
      "Your credit report currently shows overdue accounts",
    ],
    assessment: [
      { title: "Net monthly income", body: "The most direct determinant of the amount a lender will consider." },
      { title: "Credit conduct", body: "Repayment history across all existing and closed facilities." },
      { title: "Existing obligations", body: "Total EMI outgo as a proportion of income is a hard constraint for most lenders." },
      { title: "Employment or business stability", body: "Time in current employment or business, and the nature of the employer." },
    ],
    failures: [
      { title: "Applying while a recent overdue is live", body: "Resolving it first is almost always the better path." },
      { title: "Total EMI outgo already near the lender's ceiling", body: "No amount of preparation overcomes an income constraint. We will tell you when that is the case." },
      { title: "Several recent applications elsewhere", body: "A visible pattern of enquiries weakens a fresh application." },
    ],
    documents: [
      { group: "Identity and address", items: ["PAN card", "Aadhaar or passport", "Recent utility bill or rent agreement"] },
      { group: "Income", items: ["Salary slips, last 3 months", "Bank statements, last 6 months", "Form 16 or ITR, last 2 years"] },
    ],
    faqs: [
      { q: "What interest rate will I get?", a: "The lending institution sets the rate. We do not set, negotiate or promise a rate, and we would be misleading you if we quoted one." },
      { q: "Will applying affect my credit report?", a: "A formal application creates an enquiry on your report. That is one reason we prefer to prepare once and submit once, rather than apply widely." },
    ],
    seo: {
      title: "Personal Loan",
      description:
        "Personal loan facilitation by Loan Manager. Honest assessment of what lenders look for, and a properly prepared application. The lender decides approval and terms.",
    },
  },

  "education-loan": {
    slug: "education-loan",
    name: "Education Loan",
    statement:
      "For funding study in India or abroad. Assessed on the course, the institution, the co-applicant's income and, above a threshold, on security.",
    suits: [
      "Admission is confirmed, or an offer letter is in hand",
      "A co-applicant with documented income is available",
      "The course and institution are recognised",
    ],
    doesNotSuit: [
      "Admission is not yet confirmed in any form",
      "No co-applicant is available",
      "The requirement is for living costs unconnected to a course",
    ],
    assessment: [
      { title: "Course and institution", body: "Recognition and reputation of both bear directly on the terms available." },
      { title: "Co-applicant income", body: "Most education loans are assessed on the parent or guardian's income and credit conduct." },
      { title: "Security above threshold", body: "Beyond a defined amount, most lenders require collateral. The threshold differs by institution." },
      { title: "Total cost of study", body: "Tuition, living costs, travel and insurance together determine the requirement." },
    ],
    failures: [
      { title: "Applying before the admission letter exists", body: "Most lenders will not process without confirmed admission or a formal offer." },
      { title: "Co-applicant income documents incomplete", body: "The co-applicant's file is assessed as rigorously as any borrower's." },
      { title: "Cost estimate that does not match the institution's schedule", body: "The lender verifies the fee structure directly." },
    ],
    documents: [
      { group: "Student", items: ["Admission or offer letter", "Academic records — 10th, 12th, graduation", "Entrance or language test scores", "PAN and Aadhaar", "Passport and visa, for study abroad"] },
      { group: "Co-applicant", items: ["PAN and Aadhaar", "Income documents — salary slips or ITR", "Bank statements, last 6 months"] },
      { group: "Course", items: ["Fee structure from the institution", "Estimated cost of living", "Scholarship letter, if any"] },
    ],
    faqs: [
      { q: "Is a co-applicant always required?", a: "Almost always. Most lending institutions assess education loans primarily on the co-applicant's income and credit conduct." },
      { q: "Can living expenses be included?", a: "Many institutions include living costs within the sanctioned amount. What is included is the lender's decision." },
    ],
    seo: {
      title: "Education Loan",
      description:
        "Education loan facilitation by Loan Manager for study in India and abroad. We prepare the student and co-applicant file. The lender decides approval and terms.",
    },
  },

  "vehicle-loan": {
    slug: "vehicle-loan",
    name: "Vehicle Loan",
    statement:
      "For purchasing a new or used vehicle. The vehicle itself is the security, which generally makes the file simpler than an unsecured application.",
    suits: [
      "The vehicle has been identified, or a quotation is available",
      "Your income is documented",
      "Your credit conduct is clean",
    ],
    doesNotSuit: [
      "The vehicle is older than most lenders will finance",
      "The seller cannot provide clear ownership documentation",
    ],
    assessment: [
      { title: "Vehicle, age and valuation", body: "For used vehicles, age and condition determine both the amount and the tenure available." },
      { title: "Income and repayment capacity", body: "The EMI as a proportion of documented income." },
      { title: "Credit conduct", body: "Repayment history on existing and previous facilities." },
      { title: "Down payment", body: "The proportion funded by the applicant affects the terms available." },
    ],
    failures: [
      { title: "Used vehicle older than the lender's ceiling", body: "Each institution sets its own limit on vehicle age at the end of the tenure." },
      { title: "Registration or ownership documents incomplete", body: "Particularly common in private used-vehicle sales." },
      { title: "Quotation that does not match the invoice", body: "The lender funds against the invoice, not the quotation." },
    ],
    documents: [
      { group: "Identity and address", items: ["PAN card", "Aadhaar or passport", "Driving licence", "Recent utility bill"] },
      { group: "Income", items: ["Salary slips, last 3 months, or ITR last 2 years", "Bank statements, last 6 months"] },
      { group: "Vehicle", items: ["Proforma invoice or quotation", "Registration certificate, for used vehicles", "Insurance details", "Valuation report, for used vehicles"] },
    ],
    faqs: [
      { q: "Are used vehicles financed?", a: "Many partner institutions finance used vehicles, subject to age and valuation. Terms differ meaningfully from new-vehicle finance." },
      { q: "How much down payment is needed?", a: "That is set by the lending institution and varies with the vehicle and your profile." },
    ],
    seo: {
      title: "Vehicle Loan",
      description:
        "Vehicle loan facilitation by Loan Manager for new and used vehicles. We prepare and submit your application. The lender decides approval and terms.",
    },
  },

  "balance-transfer": {
    slug: "balance-transfer",
    name: "Balance Transfer",
    statement:
      "Moving an existing loan to another lending institution. Worth doing when the saving genuinely exceeds the cost of moving — and often it does not.",
    suits: [
      "A meaningful part of your tenure remains",
      "Your credit conduct has improved since the original loan",
      "The rate difference is substantial, not marginal",
    ],
    doesNotSuit: [
      "You are in the final years of the tenure — most interest has already been paid",
      "The rate difference is small once switching costs are counted",
      "Your existing lender will match the rate on request, which is always worth asking first",
    ],
    assessment: [
      { title: "Outstanding balance and remaining tenure", body: "The saving is a function of both. Late in a tenure, the arithmetic rarely works." },
      { title: "Repayment track record", body: "A clean record on the existing loan is the strongest part of a transfer application." },
      { title: "Current property valuation", body: "For secured transfers, the new lender values the property again." },
      { title: "The true cost of switching", body: "Processing fee, legal and valuation charges, and MOD or stamp duty where applicable." },
    ],
    failures: [
      { title: "Counting the rate saving and ignoring the switching cost", body: "The honest calculation is the break-even month, not the headline rate difference." },
      { title: "Transferring late in the tenure", body: "By then most of the interest has already been paid and the saving is small." },
      { title: "Not asking the existing lender first", body: "Many will reduce the rate on request. That costs nothing and takes one conversation." },
    ],
    documents: [
      { group: "Existing loan", items: ["Sanction letter and loan agreement", "Statement of account and outstanding certificate", "Repayment track record, last 12 months", "List of documents held by the existing lender"] },
      { group: "Identity and income", items: ["PAN and Aadhaar", "Income documents as per employment type", "Bank statements, last 6 months"] },
      { group: "Property", items: ["Chain of title documents", "Approved plan and occupancy certificate"] },
    ],
    faqs: [
      { q: "Will I actually save money?",
        a: "Sometimes not. The break-even depends on the remaining tenure, the rate difference and the switching costs. If the arithmetic does not favour you, we will say so." },
      { q: "Should I ask my current lender first?",
        a: "Yes, always. Many lenders will reduce a rate on request. It costs nothing to ask and it may make the transfer unnecessary." },
    ],
    seo: {
      title: "Balance Transfer",
      description:
        "Loan balance transfer facilitation by Loan Manager, including the true cost of switching and the break-even calculation. The lender decides approval and terms.",
    },
  },
};
