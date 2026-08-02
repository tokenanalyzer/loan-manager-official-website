import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/content/legal";
import { LEGAL_DOCS } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Legal",
  description:
    "Privacy Policy, Terms & Conditions, Loan Facilitation Disclaimer, Customer Consent, Data Deletion Policy, Company Information and Grievance Redressal.",
  alternates: { canonical: "/legal" },
};

export default function LegalIndex() {
  return (
    <>
      <PageHeader
        index="LEGAL"
        label="Documents"
        meta="Seven documents"
        title="Everything, in full and in plain language."
        lede="These are the same documents that govern the Loan Manager app. Presentation differs; meaning does not."
        crumbs={[{ label: "Legal" }]}
      />
      <Section ground="canvas" className="defer-paint">
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {LEGAL_DOCS.map((d) => {
            const slug = d.href.split("/").pop()!;
            const doc = LEGAL[slug];
            return (
              <RevealItem key={d.href}>
                <Link href={d.href} className="group block h-full">
                  <Card interactive className="h-full p-8">
                    <h2 className="text-h3">{d.title}</h2>
                    {doc && (
                      <>
                        <p className="mt-3 text-body text-slate-600">{doc.summary}</p>
                        <p className="mt-6 font-mono text-mono-label uppercase text-slate-400">
                          Version {doc.version} · Effective {doc.effective}
                        </p>
                      </>
                    )}
                  </Card>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>
      <PageClose {...CLOSE.legal} />

    </>
  );
}
