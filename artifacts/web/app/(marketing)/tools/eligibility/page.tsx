import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EligibilityChecker } from "@/components/ui/EligibilityChecker";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { StickyCta } from "@/components/ui/StickyCta";

export const metadata: Metadata = {
  title: "Loan Eligibility Checker — Free, Runs in Your Browser",
  description:
    "A 2-minute eligibility check for Home Loan, Personal Loan, Business Loan and more. Nothing is transmitted while you answer — indicative only, not an offer.",
  alternates: { canonical: "/tools/eligibility" },
};

const FAQ = [
  { q: "Is this a real approval decision?", a: "No. It is an indicative estimate calculated from the numbers you enter, using representative rates and terms. Approval, interest rate, tenure and disbursement are decided solely by the lending institution." },
  { q: "Does anything I type here get sent anywhere?", a: "No. Every question runs entirely in your browser. The only moment anything leaves your device is if you choose to tap \"Continue on WhatsApp\" on the result screen." },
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

export default function EligibilityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label="Eligibility check"
        meta="2 minutes · Runs in your browser"
        title="Understand where your file stands before you speak to anyone."
        lede="Six short questions. Nothing is transmitted while you answer — the only step that shares anything is your own tap on WhatsApp at the end."
        crumbs={[{ label: "Tools" }, { label: "Eligibility check" }]}
      />
      <Section ground="canvas">
        <h2 className="sr-only">Eligibility check</h2>
        <Reveal><EligibilityChecker /></Reveal>
      </Section>
      <Section ground="surface" index="02" label="Questions" title="What this does and does not tell you.">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={FAQ} /></Reveal>
        </div>
      </Section>
      <PageClose {...CLOSE.customer} />
      <StickyCta href="/contact" label="Talk to an advisor" />
    </>
  );
}
