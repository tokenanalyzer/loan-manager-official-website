import type { Metadata } from "next";
import { Suspense } from "react";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EligibilityChecker } from "@/components/ui/EligibilityChecker";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { StickyCta } from "@/components/ui/StickyCta";

const TITLE = "Loan Eligibility Calculator India — Check Home & Personal Loan Eligibility";
const DESCRIPTION =
  "Check your indicative loan eligibility online in 2 minutes for Home Loan, Personal Loan, Business Loan & LAP. Runs entirely in your browser without transmitting your data; indicative only, not an offer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/eligibility" },
  openGraph: {
    title: `${TITLE} — ${COMPANY.brand}`,
    description: DESCRIPTION,
    url: `${COMPANY.siteUrl}/tools/eligibility`,
  },
  twitter: {
    title: `${TITLE} — ${COMPANY.brand}`,
    description: DESCRIPTION,
  },
};

const FAQ = [
  { q: "Is this a real approval decision?", a: "No. It is an indicative estimate calculated from the numbers you enter, using representative rates and terms. Approval, interest rate, tenure and disbursement are decided solely by the lending institution." },
  { q: "Does anything I type here get sent anywhere?", a: "No. Every question runs entirely in your browser. The only moment anything leaves your device is if you choose to tap \"Continue on WhatsApp\" on the result screen." },
  { q: "Does using this browser calculator submit a credit bureau inquiry?", a: "No. This calculator operates entirely inside your browser using mathematical formulas on the figures you input. It does not require personal identification details like PAN or Aadhaar, and no credit bureau report is pulled." },
  { q: "What is FOIR and how do lending institutions calculate it?", a: "FOIR stands for Fixed Obligation to Income Ratio. Lending institutions calculate the proportion of your documented net monthly income that is committed to existing debts and EMIs. Most institutions maintain an affordability ceiling between 40% and 50% of net income for total servicing obligations." },
  { q: "Can adding an earning co-applicant improve loan eligibility?", a: "Yes. In many cases, lenders allow pooling the documented income of an immediate family member—such as an employed spouse or parent. Combining incomes increases allowable total monthly EMI capacity, subject to the co-applicant's credit track record and documents." },
  { q: "How does repayment tenure impact indicative eligibility?", a: "A longer tenure spreads repayment across more months, resulting in a lower EMI per lakh borrowed. This allows a given monthly repayment capacity to support a larger principal amount, subject to institution age limits and property constraints." },
  { q: "What happens if the result says I am not ready yet?", a: "We tell you plainly what stands in the way — usually existing EMIs relative to income — and roughly what tends to change it. Nothing is captured and there is no follow-up call." },
  { q: "Why do you ask for a credit score band?", a: "It helps make the estimate more realistic. \"I don't know\" is a genuinely fine answer and changes nothing about how the rest of your answers are used." },
  { q: "Can I use this for any of the seven loan types?", a: "Yes. The first question lets you pick the loan type, and the estimate adjusts its assumptions accordingly." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const webAppLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Loan Eligibility Calculator",
  url: `${COMPANY.siteUrl}/tools/eligibility`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript",
  description:
    "A free client-side tool to calculate indicative borrowing capacity and affordability across home, personal, and business loan categories.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  provider: {
    "@type": "Organization",
    name: COMPANY.legalName,
    url: COMPANY.siteUrl,
  },
};

const ASSESSMENT_PRINCIPLES = [
  {
    title: "Affordability ceiling, not entitlement",
    body: "Loan eligibility is fundamentally a measure of debt-servicing headroom. Lending institutions assess whether your verifiable surplus income comfortably accommodates the proposed monthly instalment alongside existing liabilities.",
  },
  {
    title: "The 40% to 50% FOIR threshold",
    body: "Fixed Obligation to Income Ratio (FOIR) is the primary underwriting filter. Most partner banks and NBFCs require that your total monthly instalments—existing loans plus the requested facility—remain within 40% to 50% of documented net earnings.",
  },
  {
    title: "Salaried vs. self-employed assessment",
    body: "Salaried profiles are assessed against consistent salary slips, Form 16 certificates, and primary salary account credits. Self-employed files are evaluated on 2 to 3 years filed ITRs, financial computations, and 12-month business turnover.",
  },
  {
    title: "Actionable ways to improve headroom",
    body: "Borrowers can improve borrowing capacity by paying down small short-term loans or credit card balances, opting for an appropriate loan tenure, or including an earning family co-applicant with documented income.",
  },
];

export default function EligibilityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }}
      />
      <PageHeader
        index="01"
        label="Eligibility check"
        meta="2 minutes · Runs in your browser"
        title="Understand where your file stands before you speak to anyone."
        lede="Six short questions. Nothing is transmitted while you answer — the only step that shares anything is your own tap on WhatsApp at the end."
        crumbs={[{ label: "Eligibility check" }]}
      />
      <Section ground="canvas">
        <h2 className="sr-only">Eligibility check</h2>
        <Reveal>
          <Suspense fallback={null}>
            <EligibilityChecker />
          </Suspense>
        </Reveal>
      </Section>

      <Section
        ground="surface"
        index="02"
        label="Assessment criteria"
        title="How lending institutions evaluate borrowing eligibility."
        lede="We do not underwrite or approve loans. This overview reflects the standard criteria lending institutions use to assess borrower repayment capacity."
      >
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {ASSESSMENT_PRINCIPLES.map((p) => (
            <RevealItem key={p.title}>
              <Card className="h-full p-8">
                <h3 className="text-h3 text-ink">{p.title}</h3>
                <p className="mt-3 text-body text-slate-600 measure">{p.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-14 rounded-xl border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <span className="font-mono text-mono-label uppercase text-slate-400">
                Instalment calculation
              </span>
              <h3 className="mt-2 text-h3 text-ink">Know the exact loan amount you need?</h3>
              <p className="mt-2 text-body text-slate-600 max-w-[55ch]">
                Estimate your monthly EMI and total interest outgo across different tenures and interest rates using our browser EMI estimator.
              </p>
            </div>
            <Button href="/tools/emi" variant="secondary" arrow className="shrink-0">
              Open EMI Estimator
            </Button>
          </div>
        </div>
      </Section>

      <Section ground="canvas" index="03" label="Questions" title="What this does and does not tell you.">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={FAQ} /></Reveal>
        </div>
      </Section>
      <PageClose {...CLOSE.customer} />
      <StickyCta href="/contact" label="Talk to an advisor" />
    </>
  );
}
