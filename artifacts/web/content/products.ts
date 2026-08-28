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
        q: "How much down payment will I need?",
        a: "Per RBI's LTV (loan-to-value) rules, a lender can finance at most 90% of the property's value for loans up to ₹30 lakh, 80% between ₹30–75 lakh, and 75% above ₹75 lakh — the remainder is your down payment. These are ceilings, not entitlements: the actual amount still depends on the lender's assessment of your profile, credit score and repayment capacity.",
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
      {
        q: "What credit score do lenders typically look for?",
        a: "Most lenders prefer a higher score, though every institution sets its own threshold and reads the complete file, not the score alone. A lower score does not automatically rule you out — it changes which lender may suit your profile.",
      },
      {
        q: "What happens if one lender rejects my application?",
        a: "A single rejection does not end the process. We review the reason, address what caused it where possible, and identify a different institution suited to the corrected file rather than resubmitting it unchanged.",
      },
    ],
    seo: {
      title: "Home Loan in Thane & Mumbai — Eligibility & Documents",
      description:
        "Home loan facilitation in Thane, Mumbai & Navi Mumbai. Check eligibility, see the documents required, and apply — we prepare your file for the right lender. Not a bank. Not an NBFC.",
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
        a: "Lenders sanction a portion of the property's assessed valuation — commonly in the region of 50% to 75%, though the exact figure varies by lender, property type and your repayment capacity — rather than a number you propose. We cannot and do not assess eligibility.",
      },
      {
        q: "Is commercial property accepted?",
        a: "Many partner institutions accept commercial property, though terms differ from residential. The receiving lender determines what it will accept.",
      },
      {
        q: "My income is not salaried. Is that a problem?",
        a: "No. It means the file needs to be prepared properly — ITR, computation and banking presented so they reconcile. That preparation is the service.",
      },
      {
        q: "Can I get a loan against an inherited or ancestral property?",
        a: "Sometimes, provided the title is clear and every legal heir with a claim is party to the application. Disputed or partially settled inheritance is one of the more common reasons a LAP file stalls.",
      },
      {
        q: "What is the maximum tenure available?",
        a: "Tenure is set by the lending institution, generally longer than an unsecured loan because the property secures it. The exact maximum depends on the lender, the property and your age.",
      },
      {
        q: "Does the loan purpose need to be specified?",
        a: "Most lenders ask for a stated, permissible purpose. It does not need to be property-related, but it does need to be declared and consistent with the rest of the file.",
      },
    ],
    seo: {
      title: "Loan Against Property in Thane & Mumbai — LAP Facilitation",
      description:
        "Loan Against Property facilitation in Thane, Mumbai & Navi Mumbai for self-employed and business borrowers. Eligibility, documents and the LAP process explained plainly.",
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
      { group: "Identity and business", items: ["PAN — individual and entity", "Aadhaar of proprietors or directors", "Business registration, GST certificate", "Udyam Registration certificate, if registered as an MSME", "Partnership deed or MOA and AOA"] },
      { group: "Financial", items: ["ITR with computation, last 2–3 years", "Audited financials, last 2 years", "Bank statements, last 12 months, all accounts", "GST returns, last 12 months"] },
    ],
    faqs: [
      { q: "Is collateral required?", a: "That depends on the amount, the product and the lending institution. Both secured and unsecured structures exist; the lender determines what it requires." },
      { q: "How quickly can funds be arranged?", a: "We can prepare and submit a complete file quickly. The lender's assessment and disbursement timeline is set by the lender, and we will not promise a date we do not control." },
      { q: "Can a new business apply?", a: "Most lenders expect at least a year of continuous, documented trading. A business younger than that is unlikely to be considered, regardless of how the file is prepared." },
      { q: "Are startups eligible?", a: "Standard business loan facilitation assumes an operating history with banking and tax filings to assess. Pre-revenue startups are evaluated very differently, and we will say so plainly if that is your situation." },
      { q: "What loan amount can a small business expect?", a: "The lending institution sets this from banking turnover, declared income and existing obligations. We do not estimate or promise an amount before a lender has reviewed the file." },
      { q: "Do proprietorship firms qualify, or only companies?", a: "Proprietorships, partnerships and companies are all considered by different lenders on different terms. The entity structure affects which documents are required, not whether you can apply." },
    ],
    seo: {
      title: "Business Loan in Thane & Mumbai — Working Capital & Expansion",
      description:
        "Business loan facilitation in Thane, Mumbai & Navi Mumbai for working capital and expansion. We prepare and submit your file — the lender decides approval and terms.",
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
      { q: "Do you charge me a fee for a personal loan?", a: "There is no mandatory facilitation fee charged to customers. On a Personal Loan specifically, we also pay you a reward of up to 1% of the disbursed amount, from our own payout, once the loan is disbursed." },
      { q: "What is the maximum personal loan amount available?", a: "That is set by the lending institution based on your income, existing obligations and credit conduct. We do not estimate or promise a figure ahead of the lender's own assessment." },
      { q: "How is a personal loan different from a loan against property?", a: "A personal loan is unsecured, so approval rests almost entirely on income and credit conduct. Loan Against Property is secured, generally allows a larger amount and longer tenure, but takes longer to process." },
      { q: "Can I prepay or foreclose a personal loan early?", a: "Most lenders allow prepayment, sometimes with a charge depending on the loan's terms and whether the rate is fixed or floating. The exact terms are set by the lender in your loan agreement." },
    ],
    seo: {
      title: "Personal Loan in Thane & Mumbai — Apply & Check Eligibility",
      description:
        "Personal loan facilitation in Thane, Mumbai & Navi Mumbai, with a reward paid to you on disbursement. Check your eligibility in 2 minutes, entirely in your browser.",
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
      { q: "Is collateral required for an education loan?", a: "Beyond a threshold set by the lender, most institutions require collateral — typically property. Below that threshold, many loans are unsecured against the co-applicant's income alone." },
      { q: "Can I apply before receiving an admission offer?", a: "Most lenders will not process an application without confirmed admission or a formal offer letter. Preparing supporting documents in advance is useful, but submission generally waits for the offer." },
      { q: "Does a lower academic score affect eligibility?", a: "It can, particularly for study abroad, since some lenders weigh entrance or language test scores. The institution's recognition and the co-applicant's income typically weigh more heavily than a borderline academic score." },
      { q: "What loan amount can be sanctioned for study abroad?", a: "That depends on the course, the institution, the co-applicant's income and, above a threshold, on collateral. The lending institution sets the amount; we do not estimate it in advance." },
    ],
    seo: {
      title: "Education Loan in Thane & Mumbai — India & Study Abroad",
      description:
        "Education loan facilitation in Thane, Mumbai & Navi Mumbai for study in India or abroad. We prepare the student and co-applicant file for the right lender.",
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
      { q: "What is the maximum tenure for a vehicle loan?", a: "Tenure is set by the lending institution and is generally shorter for used vehicles than new ones, since it is linked to the vehicle's age at the end of the loan." },
      { q: "Can a self-employed applicant get a vehicle loan?", a: "Yes. Self-employed applicants are assessed on ITR, business banking and, where applicable, business registration, rather than salary slips." },
      { q: "Is a co-applicant needed for a vehicle loan?", a: "Not usually, though adding one with documented income can strengthen a file where the primary applicant's income is modest relative to the vehicle's cost." },
      { q: "What happens if the vehicle valuation is lower than the invoice?", a: "The lender funds a proportion of whichever figure it assesses as lower — its own valuation or the invoice. Any shortfall is met by the applicant as a larger down payment." },
    ],
    seo: {
      title: "Vehicle Loan in Thane & Mumbai — New & Used Vehicles",
      description:
        "Vehicle loan facilitation in Thane, Mumbai & Navi Mumbai for new and used vehicle purchase. Eligibility and documents explained plainly, before you apply.",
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
      { q: "Can I transfer a loan that is still within its lock-in period?",
        a: "Some lenders impose a minimum period before a loan qualifies for transfer, and terms vary by lender and loan type. This is worth checking before any switching costs are incurred." },
      { q: "Does a balance transfer affect my credit score?",
        a: "A new application creates an enquiry, similar to any fresh loan application. Closing the old loan on schedule and maintaining the new one on time is what matters most for your score over time." },
      { q: "Can I transfer a Personal Loan, not just a home loan?",
        a: "Yes. Balance transfer facilitation applies across secured and unsecured products, though the arithmetic and lender appetite differ by product." },
      { q: "Is a fresh valuation always required for a secured transfer?",
        a: "Generally yes. The new lender values the property independently rather than relying on the original lender's figure, since the sanction is based on its own assessment." },
    ],
    seo: {
      title: "Loan Balance Transfer in Thane & Mumbai — Switch & Save",
      description:
        "Balance transfer facilitation in Thane, Mumbai & Navi Mumbai, including the true cost of switching and the break-even calculation most people skip.",
    },
  },
};
