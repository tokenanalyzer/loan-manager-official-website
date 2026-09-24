import type { Metadata } from "next";
import Link from "next/link";
import { HI } from "@/content/hi";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { BilingualNotice } from "@/components/ui/BilingualNotice";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageClose } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "होम लोन — हिंदी",
  description:
    "होम लोन की जानकारी हिंदी में — पात्रता, दस्तावेज़, डाउन पेमेंट, ब्याज दर और आवेदन प्रक्रिया। बैंक नहीं, NBFC नहीं — हम आपकी फ़ाइल तैयार करते हैं।",
  alternates: {
    canonical: "/hi/services/home-loan",
    languages: { "en-IN": "/services/home-loan", "hi-IN": "/hi/services/home-loan" },
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HI.homeLoan.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/**
 * The service-level Service/LocalBusiness/Organization/WebSite JSON-LD is
 * already emitted sitewide by app/(marketing)/layout.tsx — this page only
 * adds FAQPage, matching the pattern used on every other FAQ-bearing page.
 */
export default function HindiHomeLoanPage() {
  return (
    <div lang="hi">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader
        index="01"
        label={HI.homeLoan.title}
        meta="फैसिलिटेशन"
        title={HI.homeLoan.title}
        lede={HI.homeLoan.statement}
        crumbs={[{ label: "Loan Manager हिंदी", href: "/hi" }, { label: HI.homeLoan.title }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/tools/eligibility?product=home-loan" size="lg" arrow>
            {HI.nav.eligibility}
          </Button>
          <Button href="/contact" size="lg" variant="onDark">
            {HI.nav.talkToAdvisor}
          </Button>
        </div>
      </PageHeader>

      {/* किसके लिए सही है / नहीं है */}
      <Section ground="canvas" index="02" label="उपयुक्तता" meta="दोनों दिशाएं">
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8">
              <span className="font-mono text-mono-label uppercase text-verified">यह सही हो सकता है अगर</span>
              <ul className="mt-6 space-y-4">
                {HI.homeLoan.suits.map((s) => (
                  <li key={s} className="flex gap-3 text-body text-slate-600">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-verified" />
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="h-full p-8">
              <span className="font-mono text-mono-label uppercase text-attention">कुछ और सोचें अगर</span>
              <ul className="mt-6 space-y-4">
                {HI.homeLoan.doesNotSuit.map((s) => (
                  <li key={s} className="flex gap-3 text-body text-slate-600">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-attention" />
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* पात्रता — लेंडर क्या देखता है */}
      <Section
        ground="surface"
        index="03"
        label="पात्रता (Eligibility)"
        meta="लेंडर के अनुसार"
        title="लेंडिंग संस्थाएं आमतौर पर क्या देखती हैं।"
        lede="हम आपकी पात्रता तय नहीं करते। यह वह है जो आपकी फ़ाइल पाने वाली संस्थाएं आमतौर पर देखती हैं, ताकि आपको पता हो कि आपके आवेदन को किस आधार पर पढ़ा जा रहा है।"
      >
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {HI.homeLoan.assessment.map((a) => (
            <RevealItem key={a.title}>
              <Card className="h-full p-8">
                <h3 className="text-h3">{a.title}</h3>
                <p className="mt-3 text-body text-slate-600">{a.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* डाउन पेमेंट */}
      <Section ground="linen" index="04" label="डाउन पेमेंट" meta="RBI के नियम">
        <Reveal>
          <BilingualNotice className="mt-12" hi={HI.homeLoan.downPaymentHi} en={HI.homeLoan.downPaymentEn} />
        </Reveal>
      </Section>

      {/* ब्याज दर */}
      <Section ground="canvas" index="05" label="ब्याज दर (Interest Rate)" meta="लेंडर तय करता है">
        <Reveal>
          <BilingualNotice className="mt-12" hi={HI.homeLoan.interestRateHi} en={HI.homeLoan.interestRateEn} />
        </Reveal>
        <Reveal>
          <p className="mt-8 text-body text-slate-600 measure">
            सही अनुमान के लिए —{" "}
            <Link href="/tools/emi" className="link-draw text-blue-600">
              EMI कैलकुलेटर (EMI Calculator)
            </Link>{" "}
            इस्तेमाल करें। यह पूरी तरह आपके ब्राउज़र में चलता है, कुछ भी कहीं नहीं भेजा जाता।
          </p>
        </Reveal>
      </Section>

      {/* सामान्य गलतियाँ — the block no competitor writes, in Hindi */}
      <Section
        ground="depth"
        index="06"
        label="सामान्य गलतियाँ"
        meta="साफ़ शब्दों में"
        title="ऐसी फ़ाइलें आमतौर पर किन वजहों से अटकती हैं।"
        lede="ज़्यादातर रिजेक्शन तैयारी की कमी की वजह से होते हैं, पात्रता की कमी की वजह से नहीं। सबमिशन से पहले ठीक करना, रिजेक्शन के बाद ठीक करने से हमेशा सस्ता पड़ता है।"
      >
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {HI.homeLoan.failures.map((f, i) => (
            <RevealItem key={f.title}>
              <div className="glass h-full rounded-xl p-8">
                <span className="font-mono text-mono-label uppercase text-attention-on-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h3">{f.title}</h3>
                <p className="mt-3 text-body text-white/65">{f.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* दस्तावेज़ */}
      <Section
        ground="surface"
        index="07"
        label="दस्तावेज़ (Documents)"
        meta="क्या इकट्ठा करें"
        title="आमतौर पर यह दस्तावेज़ चाहिए होते हैं।"
        lede="ज़रूरत संस्था और प्रोफ़ाइल के हिसाब से अलग हो सकती है। यह वह सेट है जिससे तैयारी जल्दी आगे बढ़ती है।"
      >
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {HI.homeLoan.documents.map((g) => (
            <RevealItem key={g.group}>
              <Card className="h-full p-8">
                <h3 className="text-h3">{g.group}</h3>
                <ul className="mt-6 divide-y divide-line">
                  {g.items.map((it) => (
                    <li key={it} className="py-3 text-body text-slate-600">
                      {it}
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <div className="mt-10">
            <Button href="/process/documents" variant="secondary" arrow>
              पूरी दस्तावेज़ लिस्ट (Full checklist)
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* प्रक्रिया — links to the shared Hindi process page rather than repeating it */}
      <Section ground="canvas" index="08" label="प्रक्रिया (Process)" meta="चार चरण" title="प्रतिबद्ध होने से पहले, पूरी प्रक्रिया समझें।">
        <Reveal>
          <p className="mt-12 text-body-lg text-slate-600 measure">{HI.process.title}</p>
          <div className="mt-8">
            <Button href="/hi/process" variant="secondary" arrow>
              पूरी प्रक्रिया देखें
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* फ़ीस */}
      <Section ground="surface" index="09" label="फ़ीस" meta="ग्राहक को">
        <Reveal>
          <BilingualNotice className="mt-12" hi={HI.homeLoan.feeHi} en={HI.homeLoan.feeEn} />
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section ground="canvas" index="10" label="सवाल" meta="ईमानदारी से पूछे गए">
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={[...HI.homeLoan.faqs]} /></Reveal>
        </div>
      </Section>

      <PageClose
        title="अपने होम लोन के बारे में एक सवाल पूछें।"
        body={`हमें मैसेज करें या ${COMPANY.contact.phone} पर कॉल करें।`}
        actions={[
          { label: "सलाहकार से बात करें", href: "/contact" },
          { label: "व्हाट्सऐप", href: COMPANY.contact.whatsappHref },
        ]}
      />
    </div>
  );
}
