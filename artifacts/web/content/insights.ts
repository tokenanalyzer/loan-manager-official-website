import { COMPANY, type ProductSlug } from "./company";

export interface Insight {
  slug: string;
  title: string;
  summary: string;
  cluster: "Home Loan" | "Loan Against Property" | "Credit & eligibility";
  readingTime: string;
  published: string;
  reviewed: string;
  author: string;
  reviewer: string;
  body: { heading: string; paras: string[] }[];
  /**
   * The one service page this article is actually about — rendered as a
   * single contextual link on the article page. Not always the same as
   * `cluster` (e.g. a balance-transfer article is clustered under "Loan
   * Against Property" for editorial grouping, but links to the dedicated
   * Balance Transfer service page, since that's the page a reader acting on
   * this article would actually want). `null` for articles that genuinely
   * apply across products (e.g. self-employed income documentation) —
   * those link to the eligibility tool instead of an arbitrary single
   * product, rather than forcing an inaccurate link.
   *
   * An array names two or more products the article genuinely compares
   * (e.g. a Home Loan vs. Loan Against Property explainer) — the article
   * page renders one link per product rather than picking one arbitrarily.
   */
  relatedServiceSlug: ProductSlug | ProductSlug[] | null;
}

/**
 * INSIGHTS
 *
 * YMYL content. Every article carries a named author, a named reviewer and a
 * review date — this is what search quality standards require in this
 * category, and it is the same thing trust requires.
 *
 * Author/reviewer resolve to real people. Until those names are supplied they
 * render as the accountable role, never as an invented person.
 */
export const INSIGHTS: Insight[] = [
  {
    slug: "why-home-loan-applications-get-rejected",
    title: "Why home loan applications get rejected",
    summary:
      "The reasons we see most often, in the order we see them — and which ones are fixable before you apply.",
    cluster: "Home Loan",
    relatedServiceSlug: "home-loan",
    readingTime: "9 min",
    published: "2026-07-20",
    reviewed: "2026-07-20",
    author: "Loan Manager credit documentation team",
    reviewer: "Co-Founder & Developer",
    body: [
      {
        heading: "Rejection is usually a documentation event",
        paras: [
          "It is tempting to read a decline as a judgement on your finances. Usually it is not. In the files we see, the majority of declines trace back to documentation that was incomplete, internally inconsistent, or assembled in a way the receiving institution could not verify quickly.",
          "That distinction matters, because a documentation problem is fixable and an income problem often is not. Knowing which one you have is the difference between reapplying in three weeks and waiting a year.",
        ],
      },
      {
        heading: "Documents that contradict each other",
        paras: [
          "The single most common cause. Salary slips showing a net credit that does not appear in the bank statement. An ITR that does not reconcile with the computation sheet attached to it. Two addresses across three documents.",
          "A credit officer reading a file with internal contradictions has to resolve them before proceeding, and the fastest resolution available is to return the file. Nothing about your actual income has been assessed at that point.",
        ],
      },
      {
        heading: "An incomplete title chain",
        paras: [
          "For a home loan, the property is examined as rigorously as the applicant. The current sale deed proves the most recent transfer. Legal verification traces every transfer before it. A missing link — a deed not registered, an inherited share never formally partitioned, an earlier mortgage repaid but never released — stops the file regardless of income.",
          "This is worth checking before you pay a booking amount, not after.",
        ],
      },
      {
        heading: "Applying while a credit issue is live",
        paras: [
          "An overdue amount, or a settled account still showing as settled rather than closed, will be visible to every institution you approach. Resolving it first costs weeks. Applying through it costs a decline, plus an enquiry on your report that the next institution will also see.",
        ],
      },
      {
        heading: "Applying to several lenders at once",
        paras: [
          "Applicants often assume that applying widely improves the odds. It does the opposite. Each formal application creates an enquiry, and a cluster of recent enquiries reads as distress to the institutions that see it.",
          "One properly prepared application, submitted where the profile fits, is a stronger position than five scattered ones.",
        ],
      },
      {
        heading: "What we can and cannot do about this",
        paras: [
          "We can verify and organise documents, check them against each other and against the receiving institution's current criteria, and tell you honestly when a file is not ready. That is the part within our control and it is the whole of our service.",
          `We cannot approve your application, set your rate, or promise a timeline. Approval, interest rate, tenure and disbursement are decided solely by the partner Bank or NBFC. ${COMPANY.brand} is not a bank or an NBFC and does not lend.`,
        ],
      },
    ],
  },
  {
    slug: "self-employed-income-how-lenders-read-it",
    title: "How lenders read self-employed income",
    summary:
      "ITR, computation and banking are read together. Where they disagree, the lower figure usually governs.",
    cluster: "Credit & eligibility",
    relatedServiceSlug: null,
    readingTime: "11 min",
    published: "2026-07-20",
    reviewed: "2026-07-20",
    author: "Loan Manager credit documentation team",
    reviewer: "Founder",
    body: [
      {
        heading: "The problem is presentation, not income",
        paras: [
          "Self-employed applicants frequently have stronger real income than salaried applicants of the same profile, and a harder time borrowing. The reason is not the income. It is that salaried income arrives pre-formatted — a slip, a Form 16, a predictable monthly credit — and self-employed income does not.",
          "A branch channel optimised for salary slips handles this badly. It is precisely the gap a facilitator exists to close.",
        ],
      },
      {
        heading: "Three documents, read against each other",
        paras: [
          "Institutions reconcile the ITR, the computation sheet and the banking. Declared profit that banking cannot support is discounted. Banking turnover with no corresponding tax filing raises a different question entirely.",
          "Where the three disagree, most institutions work from the most conservative figure. Preparation means making sure they agree before anyone reads them.",
        ],
      },
      {
        heading: "Banking spread across accounts",
        paras: [
          "Business income often runs through several accounts. Submitting one of them presents a fraction of the picture, and a fraction is assessed as though it were the whole.",
          "Disclosing all operating accounts almost always produces a better assessment than disclosing the strongest one.",
        ],
      },
      {
        heading: "Vintage and continuity",
        paras: [
          "Length of business operation matters, and so does whether it has been continuous. A gap in filings, or a change of entity structure, needs explaining in the file rather than being discovered by a credit officer.",
        ],
      },
      {
        heading: "What this means for how you apply",
        paras: [
          "If your income is non-standard, the preparation stage is not administrative overhead. It is the substance of the application. Six weeks spent making the documents agree is worth more than any amount of shopping between institutions.",
          "Where a file genuinely needs time — a further two quarters of clean banking, for instance — we will say so rather than submit it and watch it decline.",
        ],
      },
    ],
  },
  {
    slug: "true-cost-of-a-balance-transfer",
    title: "The true cost of a balance transfer",
    summary:
      "The headline rate difference is not the saving. Here is the break-even calculation that is.",
    cluster: "Loan Against Property",
    relatedServiceSlug: "balance-transfer",
    readingTime: "8 min",
    published: "2026-07-20",
    reviewed: "2026-07-20",
    author: "Loan Manager credit documentation team",
    reviewer: "Founder",
    body: [
      {
        heading: "Start by asking your existing lender",
        paras: [
          "Before anything else: ask your current institution to review your rate. Many will reduce it on request, particularly where your repayment record is clean and market rates have moved.",
          "This costs one conversation and may make the entire exercise unnecessary. We tell customers to do this first, even though it means we do not get the file.",
        ],
      },
      {
        heading: "The costs that are not in the headline",
        paras: [
          "A transfer carries a processing fee at the new institution, legal and technical verification charges, a fresh valuation, and — where applicable — stamp duty or MOD charges on the new security creation. Some also carry a foreclosure charge at the outgoing institution, depending on the loan type and who the borrower is.",
          "Added together these frequently amount to more than the first year of interest saving.",
        ],
      },
      {
        heading: "Break-even, not rate difference",
        paras: [
          "The honest measure is the month at which cumulative saving exceeds total switching cost. If that month falls beyond your remaining tenure, the transfer loses you money regardless of how attractive the rate looks.",
          "Late in a tenure, most of the interest has already been paid. A transfer at that stage rarely makes arithmetic sense.",
        ],
      },
      {
        heading: "When a transfer genuinely works",
        paras: [
          "A substantial remaining tenure, a meaningful rate difference rather than a marginal one, a credit profile that has improved since the original sanction, and an existing lender unwilling to match. When those line up, the saving over the remaining term can be significant.",
          "When they do not, we will tell you the arithmetic does not favour you.",
        ],
      },
    ],
  },
  {
    slug: "home-loan-vs-loan-against-property",
    title: "Home Loan or Loan Against Property: how to tell them apart",
    summary:
      "Both are secured against real estate, and the paperwork looks similar. What actually decides which one fits is what you're trying to do.",
    cluster: "Home Loan",
    relatedServiceSlug: ["home-loan", "loan-against-property"],
    readingTime: "7 min",
    published: "2026-08-28",
    reviewed: "2026-08-28",
    author: "Loan Manager credit documentation team",
    reviewer: "Founder",
    body: [
      {
        heading: "Two different problems, not two versions of the same product",
        paras: [
          "A Home Loan funds buying, building or transferring a home — property you do not yet fully own is the security, and the money moves toward acquiring it. A Loan Against Property raises funds against real estate you already own, for a purpose that generally has nothing to do with that property at all.",
          "The confusion is understandable: both are secured against real estate, both involve a valuation, and both put the property's title through the same kind of legal scrutiny. What differs is the direction the money is moving and what the lender is financing.",
        ],
      },
      {
        heading: "If you're buying, building or transferring a home",
        paras: [
          "A Home Loan is assessed on your income stability and documentation, your credit history and existing obligations, the property's title and approvals, and your age relative to the tenure you're seeking. Per RBI's LTV (loan-to-value) rules, a lender can finance at most 90% of the property's value for loans up to ₹30 lakh, 80% between ₹30–75 lakh, and 75% above ₹75 lakh — the rest is your down payment.",
          "This is the right product if you have identified a property, or expect to within a few months, and your income is documented and consistent.",
        ],
      },
      {
        heading: "If you already own the property and need funds",
        paras: [
          "A Loan Against Property is assessed differently: the property's valuation and marketability, your business income across banking and ITR where self-employed, title clarity, and the stated end use of funds. Lenders typically sanction in the region of 50% to 75% of the assessed valuation — the exact figure varies by lender, property type and repayment capacity.",
          "This is the right product if you own residential or commercial property with clear title and need a larger amount or longer tenure than an unsecured loan would allow — particularly useful where your income is genuine but does not fit a salary slip.",
        ],
      },
      {
        heading: "Can the same property support both?",
        paras: [
          "Not at the same time in the way that question is usually meant. A property already mortgaged to secure a Home Loan carries an existing charge, and that charge has to be released — the loan repaid, or the security formally discharged — before the same property can be offered as fresh security for a Loan Against Property. This is standard secured-lending practice, not a rule specific to any one lender.",
          "It is also, in our experience, one of the more common points of confusion: an applicant assumes equity in a partly-repaid home loan is automatically available to borrow against, when in fact the existing lender's charge has to be addressed first.",
        ],
      },
      {
        heading: "Which one to talk to us about",
        paras: [
          "If you're acquiring a home, start with Home Loan facilitation. If you already hold the property and the requirement is unrelated to it, Loan Against Property is very likely the closer fit. If you are not sure which describes your situation, that uncertainty is itself a reasonable starting point for a conversation — we would rather point you at the right product before you apply than after.",
        ],
      },
    ],
  },
];

export const INSIGHT_SLUGS = INSIGHTS.map((i) => i.slug);
