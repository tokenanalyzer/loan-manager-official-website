import type { Metadata } from "next";
import { HI } from "@/content/hi";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { BilingualNotice } from "@/components/ui/BilingualNotice";
import { Card } from "@/components/ui/Card";
import { PageClose } from "@/components/ui/PageClose";
import { COMPANY } from "@/content/company";

export const metadata: Metadata = {
  title: "प्रक्रिया कैसे काम करती है — Loan Manager हिंदी",
  description: "Loan Manager की पूरी प्रक्रिया हिंदी में — समझना, तैयारी, जमा करना, सहायता।",
  alternates: {
    canonical: "/hi/process",
    languages: { "en-IN": "/process", "hi-IN": "/hi/process" },
  },
};

export default function HindiProcessPage() {
  return (
    <div lang="hi">
      <PageHeader
        index="01"
        label="प्रक्रिया"
        meta="चार चरण"
        title={HI.process.title}
        crumbs={[{ label: "Loan Manager हिंदी", href: "/hi" }, { label: "प्रक्रिया" }]}
      />
      <Section ground="canvas">
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
          {HI.process.stages.map((s) => (
            <RevealItem key={s.n}>
              <Card className="h-full p-8">
                <span className="font-mono text-mono-label uppercase text-blue-600">{s.n}</span>
                <h2 className="mt-4 text-h3">{s.title}</h2>
                <p className="mt-3 text-body text-slate-600">{s.body}</p>
                <p className="mt-4 text-caption text-slate-400">{s.duration}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <BilingualNotice
            className="mt-14"
            hi={HI.process.approvalHi}
            en={HI.process.approvalEn}
          />
        </Reveal>
      </Section>
      <PageClose
        title="कोई सवाल है? हमसे बात करें।"
        body={`हमें मैसेज करें या ${COMPANY.contact.phone} पर कॉल करें।`}
        actions={[
          { label: "सलाहकार से बात करें", href: "/contact" },
          { label: "व्हाट्सऐप", href: COMPANY.contact.whatsappHref },
        ]}
      />
    </div>
  );
}
