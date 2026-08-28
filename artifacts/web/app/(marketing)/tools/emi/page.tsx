import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EstimatorPanel } from "@/components/ui/EstimatorPanel";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "EMI estimator",
  description:
    "An EMI estimator that runs entirely in your browser. Nothing is transmitted, and no phone number is required. Indicative only — the lender sets the terms.",
  alternates: { canonical: "/tools/emi" },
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

export default function EmiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label="Estimator"
        meta="Runs in your browser"
        title="Understand the numbers before you speak to anyone."
        lede="No phone number, no email, no account. Move the sliders and the figures update instantly — nothing leaves this page."
        crumbs={[{ label: "Tools" }, { label: "EMI estimator" }]}
      />
      <Section ground="canvas">
        <Reveal><EstimatorPanel /></Reveal>
      </Section>
      <Section ground="surface" index="02" label="Questions" title="What this does and does not tell you.">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={FAQ} /></Reveal>
        </div>
      </Section>
      <PageClose {...CLOSE.customer} />

    </>
  );
}
