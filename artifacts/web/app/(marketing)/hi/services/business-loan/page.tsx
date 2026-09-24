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
  title: "बिज़नेस लोन — हिंदी",
  description: "बिज़नेस लोन की जानकारी हिंदी में — पात्रता, दस्तावेज़ और फ़ीस।",
  alternates: {
    canonical: "/hi/services/business-loan",
    languages: { "en-IN": "/services/business-loan", "hi-IN": "/hi/services/business-loan" },
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HI.businessLoan.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HindiBusinessLoanPage() {
  return (
    <div lang="hi">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label={HI.businessLoan.title}
        meta="फैसिलिटेशन"
        title={HI.businessLoan.title}
        lede={HI.businessLoan.statement}
        crumbs={[{ label: "Loan Manager हिंदी", href: "/hi" }, { label: HI.businessLoan.title }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/tools/eligibility?product=business-loan" size="lg" arrow>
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
            {HI.businessLoan.suits.map((s) => (
              <li key={s} className="flex gap-3 text-body text-slate-600">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-verified" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section ground="surface" index="02" label="फ़ीस" meta="ग्राहक को">
        <Reveal>
          <BilingualNotice className="mt-12" hi={HI.businessLoan.feeHi} en={HI.businessLoan.feeEn} />
        </Reveal>
      </Section>

      <Section ground="canvas" index="03" label="सवाल" meta="ईमानदारी से पूछे गए">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={[...HI.businessLoan.faqs]} /></Reveal>
        </div>
      </Section>

      <PageClose
        title="अपने बिज़नेस लोन के बारे में एक सवाल पूछें।"
        body={`हमें मैसेज करें या ${COMPANY.contact.phone} पर कॉल करें।`}
        actions={[
          { label: "सलाहकार से बात करें", href: "/contact" },
          { label: "व्हाट्सऐप", href: COMPANY.contact.whatsappHref },
        ]}
      />
    </div>
  );
}
