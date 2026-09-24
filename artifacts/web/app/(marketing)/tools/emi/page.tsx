import type { Metadata } from "next";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EstimatorPanel } from "@/components/ui/EstimatorPanel";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

const TITLE = "Loan EMI Calculator India — Free EMI Estimator";
const DESCRIPTION =
  "Calculate indicative monthly loan EMIs for Home, Personal, and Business loans online. Runs entirely in your browser with no phone number required. Indicative only — the lender sets the terms.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/emi" },
  openGraph: {
    title: `${TITLE} — ${COMPANY.brand}`,
    description: DESCRIPTION,
    url: `${COMPANY.siteUrl}/tools/emi`,
  },
  twitter: {
    title: `${TITLE} — ${COMPANY.brand}`,
    description: DESCRIPTION,
  },
};

const FAQ = [
  { q: "Is this an offer?", a: "No. It is arithmetic on the numbers you entered. Loan amount, interest rate, tenure and approval are determined solely by the lending institution." },
  { q: "How is the EMI figure calculated?", a: "The standard reducing-balance formula: EMI = P × r × (1+r)ⁿ / ((1+r)ⁿ − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months. It is the same method lenders use for the base figure — before their own fees and terms are applied." },
  { q: "Why do you not ask for my phone number?", a: "Because the calculation happens in your browser and there is nothing to send. A calculator that demands contact details before showing a result is collecting leads, not helping you." },
  { q: "What is not included in this figure?", a: "Processing fees, legal and valuation charges, insurance, and stamp duty or MOD charges where applicable. Ask us for the full picture on a specific case." },
  { q: "Why does a longer tenure increase total interest?", a: "The EMI falls because repayment is spread further, but interest accrues on the outstanding balance for longer. Lower EMI and lower total cost are opposing goals." },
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
  name: "Loan EMI Estimator",
  url: `${COMPANY.siteUrl}/tools/emi`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript",
  description:
    "A free client-side reducing-balance loan EMI calculator to estimate monthly instalments across principal, rate, and tenure.",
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

export default function EmiPage() {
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
        label="Estimator"
        meta="Runs in your browser"
        title="Understand the numbers before you speak to anyone."
        lede="No phone number, no email, no account. Move the sliders and the figures update instantly — nothing leaves this page."
        crumbs={[{ label: "EMI estimator" }]}
      />
      <Section ground="canvas">
        <Reveal><EstimatorPanel /></Reveal>
      </Section>

      <Section ground="surface" index="02" label="Questions" title="What this does and does not tell you.">
        <div className="max-w-[860px]">
          <Reveal><Accordion items={FAQ} /></Reveal>

          <div className="mt-14 rounded-xl border border-line bg-surface p-7 sm:p-9">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <span className="font-mono text-mono-label uppercase text-slate-400">
                  Borrowing headroom
                </span>
                <h3 className="mt-2 text-h3 text-ink">Want to know if your income supports this EMI?</h3>
                <p className="mt-2 text-body text-slate-600 max-w-[55ch]">
                  Check your indicative borrowing capacity across 6 questions with our browser-based eligibility calculator.
                </p>
              </div>
              <Button href="/tools/eligibility" variant="secondary" arrow className="shrink-0">
                Check Your Eligibility
              </Button>
            </div>
          </div>
        </div>
      </Section>
      <PageClose {...CLOSE.customer} />
    </>
  );
}
