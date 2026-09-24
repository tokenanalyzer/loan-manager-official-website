import type { Metadata } from "next";
import { HI } from "@/content/hi";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BilingualNotice } from "@/components/ui/BilingualNotice";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { PageClose } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "पर्सनल लोन — हिंदी",
  description: "पर्सनल लोन की जानकारी हिंदी में — पात्रता, फ़ीस, और डिस्बर्समेंट पर 1% तक इनाम।",
  alternates: {
    canonical: "/hi/services/personal-loan",
    languages: { "en-IN": "/services/personal-loan", "hi-IN": "/hi/services/personal-loan" },
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HI.personalLoan.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HindiPersonalLoanPage() {
  return (
    <div lang="hi">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label={HI.personalLoan.title}
        meta="फैसिलिटेशन"
        title={HI.personalLoan.title}
        lede={HI.personalLoan.statement}
        crumbs={[{ label: "Loan Manager हिंदी", href: "/hi" }, { label: HI.personalLoan.title }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/tools/eligibility?product=personal-loan" size="lg" arrow>
            {HI.nav.eligibility}
          </Button>
          <Button href="/contact" size="lg" variant="onDark">
            {HI.nav.talkToAdvisor}
          </Button>
        </div>
      </PageHeader>

      <Section ground="canvas">
        <Reveal>
          <h2 className="text-h2">यह किसके लिए सही है</h2>
          <ul className="mt-6 space-y-3">
            {HI.personalLoan.suits.map((s) => (
              <li key={s} className="flex gap-3 text-body text-slate-600">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-verified" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section ground="linen" index="02" label="इनाम" meta="डिस्बर्समेंट पर">
        <Reveal>
          <h2 className="mt-12 text-h1 max-w-[20ch]">{HI.personalLoan.rewardTitle}</h2>
          <BilingualNotice className="mt-8" hi={HI.personalLoan.rewardHi} en={HI.personalLoan.rewardEn} />
        </Reveal>
      </Section>

      <Section ground="surface" index="03" label="फ़ीस" meta="ग्राहक को">
        <Reveal>
          <BilingualNotice className="mt-12" hi={HI.personalLoan.feeHi} en={HI.personalLoan.feeEn} />
        </Reveal>
      </Section>

      <Section ground="canvas" index="04" label="सवाल" meta="ईमानदारी से पूछे गए">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={[...HI.personalLoan.faqs]} /></Reveal>
        </div>
      </Section>

      <PageClose
        title="अपने पर्सनल लोन के बारे में एक सवाल पूछें।"
        body={`हमें मैसेज करें या ${COMPANY.contact.phone} पर कॉल करें।`}
        actions={[
          { label: "सलाहकार से बात करें", href: "/contact" },
          { label: "व्हाट्सऐप", href: COMPANY.contact.whatsappHref },
        ]}
      />
    </div>
  );
}
