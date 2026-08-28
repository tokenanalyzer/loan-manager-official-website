import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/content/company";
import { HI } from "@/content/hi";
import { Section, Shell } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BilingualNotice } from "@/components/ui/BilingualNotice";
import { Button } from "@/components/ui/Button";
import { PageClose } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Loan Manager हिंदी में — पर्सनल लोन, बिज़नेस लोन",
  description:
    "Loan Manager अब हिंदी में। पर्सनल लोन, बिज़नेस लोन और पूरी प्रक्रिया — सीधी, आसान भाषा में।",
  alternates: {
    canonical: "/hi",
    languages: { "en-IN": "/", "hi-IN": "/hi" },
  },
};

export default function HindiHomePage() {
  return (
    <div lang="hi">
      <section className="relative grad-depth text-white overflow-hidden">
        <Shell className="relative pt-20 pb-14 md:pt-24 md:pb-16">
          <Reveal>
            <p className="font-mono text-mono-label uppercase text-blue-300">
              {HI.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-display-xl max-w-[17ch]">{HI.hero.h1}</h1>
            <p className="mt-6 text-body-lg text-white/72 measure">{HI.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/hi/services/home-loan" size="lg" arrow>
                {HI.nav.homeLoan}
              </Button>
              <Button href="/hi/services/personal-loan" size="lg" variant="onDark">
                {HI.nav.personalLoan}
              </Button>
              <Button href="/hi/services/business-loan" size="lg" variant="onDark">
                {HI.nav.businessLoan}
              </Button>
              <Button href="/hi/process" size="lg" variant="onDark">
                {HI.nav.process}
              </Button>
            </div>
            <p className="mt-10 border-t border-white/14 pt-6 text-caption text-white/45 max-w-[72ch]">
              {HI.hero.disclaimerHi}
              <br />
              <span lang="en" className="text-white/35">{HI.hero.disclaimerEn}</span>
            </p>
          </Reveal>
        </Shell>
      </section>

      <Section ground="canvas">
        <Reveal>
          <BilingualNotice hi={HI.hero.disclaimerHi} en={HI.hero.disclaimerEn} />
        </Reveal>
        <Reveal>
          <p className="mt-10 text-body text-slate-600">
            <Link href="/" className="link-draw font-mono text-mono-label uppercase text-blue-600">
              {HI.nav.switchToEnglish}
            </Link>
          </p>
        </Reveal>
      </Section>

      <PageClose
        title="एक सवाल पूछें। आपको जवाब मिलेगा, बिक्री की बात नहीं।"
        body={`फ़ॉर्म पहले नहीं। हमें मैसेज करें, कॉल करें ${COMPANY.contact.phone} पर, या हमें कॉल-बैक के लिए कहें।`}
        actions={[
          { label: "सलाहकार से बात करें", href: "/contact" },
          { label: "व्हाट्सऐप", href: COMPANY.contact.whatsappHref },
        ]}
      />
    </div>
  );
}
