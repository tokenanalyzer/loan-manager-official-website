import type { Metadata } from "next";
import { LIMITS, COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "How we are paid",
  description:
    "Loan Manager charges customers no mandatory facilitation fee. We are compensated by the partner lender on disbursement. Published in full.",
  alternates: { canonical: "/about/how-we-are-paid" },
};

const FLOW = [
  { n: "01", t: "You pay us nothing", b: "There is no mandatory facilitation fee charged to customers for preparing and submitting an application." },
  { n: "02", t: "The lender pays on disbursement", b: "Consistent with standard DSA practice, we may receive a referral or facilitation fee from the partner institution once a loan we facilitated is disbursed." },
  { n: "03", t: "Your repayment is unchanged", b: "That fee does not increase what you repay. It is settled between the institution and us, and does not make us a party to your loan agreement." },
  { n: "04", t: "Where a file goes, and why", b: "We submit where the profile fits the institution's current criteria. Placing a file where it is likely to be declined costs us the fee and costs you a mark on your credit report — our interests align with yours here." },
];

const FAQ = [
  { q: "If banks pay you, are you sending me where it pays you most?", a: "A file placed where it does not fit gets declined, which pays us nothing and leaves an enquiry on your credit report. The commercially rational thing and the right thing are the same thing: submit where it fits." },
  { q: "Will you tell me if a direct application would be better?", a: "Yes. For some straightforward profiles with an existing banking relationship, applying directly is simpler. We will say so rather than manufacture a role for ourselves." },
  { q: "Could this ever change?", a: "If we introduce any customer-facing fee, it will be published on this page with the amount, the basis and when it applies — before you are asked to pay anything." },
  { q: "Do you sell my data?", a: "No. Your application data is shared only with the partner institution evaluating your file, solely so it can decide on your loan. It is not sold or passed to third parties for their own marketing." },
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

export default function HowWeArePaidPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label="Transparency"
        meta="How we are paid"
        title="You pay us nothing."
        lede="This is the question every informed customer asks privately. It belongs on the front of the building, not buried in a policy page."
        crumbs={[{ label: "About", href: "/about" }, { label: "How we are paid" }]}
      />

      <Section ground="canvas" index="02" label="The flow" meta="Four facts">
        <RevealGroup className="mt-4 divide-y divide-line border-y border-line">
          {FLOW.map((f) => (
            <RevealItem key={f.n} className="grid gap-4 py-8 md:grid-cols-[80px_1fr] md:gap-10">
              <span className="font-mono text-mono-label uppercase text-blue-600">{f.n}</span>
              <div>
                <h2 className="text-h2">{f.t}</h2>
                <p className="mt-3 text-body-lg text-slate-600 measure">{f.b}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <StatedLimit title="The formal wording" className="mt-12 measure">
            {LIMITS.compensation}
          </StatedLimit>
        </Reveal>
      </Section>

      <Section ground="surface" index="03" label="Questions" title="The uncomfortable ones, answered.">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={FAQ} /></Reveal>
        </div>
      </Section>

      <Section ground="depth" index="04" label="Agreement" meta="With the lender" title="Your loan agreement is not with us.">
        <Reveal>
          <StatedLimit tone="dark" title="Your agreement is with the lender" className="mt-12 measure">
            {LIMITS.agreement}
          </StatedLimit>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/legal/disclaimer" variant="onDark" arrow>Read the facilitation disclaimer</Button>
            <Button href={COMPANY.contact.whatsappHref} variant="onDark">Ask us directly</Button>
          </div>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.customer} />

    </>
  );
}
