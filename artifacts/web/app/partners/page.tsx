import type { Metadata } from "next";
import { COMPANY, LIMITS } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { PartnerGrid } from "@/components/ui/PartnerGrid";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "For lending institutions",
  description:
    "Information for Banks and NBFCs evaluating Loan Manager as a distribution partner: file quality standards, compliance posture and operating discipline.",
  alternates: { canonical: "/partners" },
};

const OFFER = [
  { t: "Files arrive complete", b: "Documents are verified for completeness and internal consistency against your current criteria before submission. We would rather delay a file than send you one that wastes your credit team's time." },
  { t: "Applications are matched, not scattered", b: "We submit where the profile fits. Volume for its own sake damages your conversion and our reputation equally." },
  { t: "Conduct is enforced, not encouraged", b: "Our terminology, claim limits and prohibited phrases are documented and enforced in our own systems — including an automated check that blocks non-compliant copy from publication." },
  { t: "One system of record", b: "Every enquiry, document, submission and status update lives in our CRM with an audit trail. Nothing depends on an individual's memory or personal phone." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Partners"
        meta="Banks & NBFCs"
        title="A distribution partner your credit team will not dread."
        lede="Loan Manager is a facilitation company operated by Rectangle Consultancy and Services Pvt. Ltd. This page is for institutions evaluating us as a channel."
        crumbs={[{ label: "For lending institutions" }]}
      >
        <div className="mt-10">
          <Button href={`mailto:${COMPANY.contact.email}?subject=Partnership%20enquiry`} size="lg" arrow>
            Partnership enquiries
          </Button>
        </div>
      </PageHeader>

      <Section ground="canvas" index="02" label="Proposition" meta="What we bring" title="What a partnership with us looks like." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {OFFER.map((o, i) => (
            <RevealItem key={o.t}>
              <Card className="h-full p-8">
                <span className="font-mono text-mono-label uppercase text-blue-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h3">{o.t}</h3>
                <p className="mt-3 text-body text-slate-600">{o.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section
        ground="navy"
        index="03"
        label="Current partners"
        meta="Reserved"
        title="Institutions we work with."
        lede={LIMITS.partners} className="defer-paint"
      >
        <Reveal><div className="mt-14"><PartnerGrid /></div></Reveal>
      </Section>

      <Section ground="surface" index="04" label="Compliance" meta="Our posture" title="How we represent your products." className="defer-paint">
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-body text-slate-600">
              <p>We do not quote rates. We do not indicate approval. We do not describe any institution as cheapest or best. Every customer-facing page states plainly that approval, interest rate, tenure and disbursement are decided solely by the lending institution.</p>
              <p>
                Our prohibited-phrase list is enforced automatically in our
                build pipeline. Copy containing any of the terms on that list —
                claims of certain approval, indicative pricing, or superlatives
                about rates — cannot reach production. The check runs on every
                build and blocks it on failure.
              </p>
              <p>Customer data is shared only with the institution evaluating a file, and only for that evaluation. It is never sold or passed to third parties for their own marketing.</p>
            </div>
            <Card className="p-8">
              <h3 className="text-h3">Diligence pack</h3>
              <p className="mt-3 text-body text-slate-600">
                Entity documentation, DSA registration, data-handling
                description, sample prepared file and conduct policy are
                available to institutions on request.
              </p>
              <div className="mt-7">
                <Button
                  href={`mailto:${COMPANY.contact.email}?subject=Diligence%20pack%20request`}
                  variant="secondary"
                  arrow
                >
                  Request the pack
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>
      <PageClose {...CLOSE.lender} />

    </>
  );
}
