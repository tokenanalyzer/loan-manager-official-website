import type { Metadata } from "next";
import { LIMITS, COMPANY, IDENTITY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "What we do not do",
  description:
    "Loan Manager does not lend, approve or price anything, and promises no outcome. A plain statement of the limits of a facilitation company, given navigation-level prominence.",
  alternates: { canonical: "/about/what-we-do-not-do" },
};

const NOT = [
  { t: "We do not lend money", b: "We hold no lending licence, take no deposits, and disburse nothing. Funds come from the partner Bank or NBFC, directly to you." },
  { t: "We do not approve or decline", b: "The receiving institution makes that decision on its own criteria. We are not consulted on it and cannot influence it." },
  { t: "We do not set interest rates", b: "Rate, tenure, processing fee and every other term belong to the lender. We do not negotiate them and we will not quote one." },
  { t: "We do not assess your eligibility", b: "We can tell you what institutions generally look at. We cannot tell you whether you qualify, and anyone who says they can is not being straight with you." },
  { t: "We do not promise outcomes", b: "No approval is certain. Any facilitator claiming otherwise is selling something they do not control." },
  { t: "We do not promise timelines we do not own", b: "We can commit to how quickly we prepare and submit. What happens after that runs on the lender's clock." },
  { t: "We do not sell your data", b: "Your information goes to the institution evaluating your file, for that purpose only. Never to third parties for their own marketing." },
  { t: "We do not contact your family for recovery", b: "We are not a lender and have no recovery function. We do not access your device contacts under any circumstance." },
];

export default function WhatWeDoNotDoPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Limits"
        meta="Stated plainly"
        title="What we do not do."
        lede="Most companies bury this in a footer. We put it in the navigation, because a firm confident in its work has no reason to hide what lies outside it."
        crumbs={[{ label: "About", href: "/about" }, { label: "What we do not do" }]}
      />

      <Section ground="canvas" className="defer-paint">
        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {NOT.map((n) => (
            <RevealItem key={n.t}>
              <Card className="h-full p-8 md:p-10">
                <span aria-hidden className="block h-1 w-9 rounded-full bg-attention" />
                <h2 className="mt-6 text-h3">{n.t}</h2>
                <p className="mt-3 text-body text-slate-600">{n.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section ground="depth" index="02" label="What we do" meta="The other side" title="What we do, precisely." className="defer-paint">
        <Reveal>
          <p className="mt-8 text-body-lg text-white/75 measure">{IDENTITY.does}</p>
          <StatedLimit tone="dark" className="mt-12 measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/process" variant="onDark" arrow>See the process</Button>
            <Button href="/legal/disclaimer" variant="onDark">Facilitation disclaimer</Button>
            <Button href={COMPANY.contact.whatsappHref} variant="onDark">Ask a question</Button>
          </div>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.customer} />

    </>
  );
}
