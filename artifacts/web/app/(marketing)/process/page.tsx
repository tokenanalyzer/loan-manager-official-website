import type { Metadata } from "next";
import { LIMITS, COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ProcessTrack } from "@/components/ui/ProcessTrack";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { StickyCta } from "@/components/ui/StickyCta";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "The full Loan Manager process: understand, prepare, submit, support. Real durations, and a clear statement of what we do not decide.",
  alternates: { canonical: "/process", languages: { "en-IN": "/process", "hi-IN": "/hi/process" } },
};

const PROMISES = [
  { t: "You are never passed around", b: "One named relationship manager stays with your file from the first conversation to the lender's decision." },
  { t: "You always know the next step", b: "At any point you can ask where your file stands and get a specific answer, not a status word." },
  { t: "We tell you when to wait", b: "If your file is not ready, we say so and explain what would change it. We do not submit weak applications to look busy." },
  { t: "Nothing is submitted without you", b: "You know which institution your file is going to, and why, before it is sent." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Process"
        meta="Four stages"
        title="The whole process, before you commit to any of it."
        lede="Four stages with real durations. What happens in each, what we control, and where the decision passes out of our hands entirely."
        crumbs={[{ label: "How it works" }]}
      />

      <Section ground="canvas">
        <h2 className="sr-only">The four stages</h2>
        <ProcessTrack />
        <Reveal>
          <StatedLimit className="mt-16 measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
        </Reveal>
      </Section>

      <Section
        ground="surface"
        index="02"
        label="Commitments"
        meta="What you can hold us to"
        title="Four things you can expect throughout."
      >
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {PROMISES.map((p, i) => (
            <RevealItem key={p.t}>
              <Card className="h-full p-8">
                <span className="font-mono text-mono-label uppercase text-blue-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h3">{p.t}</h3>
                <p className="mt-3 text-body text-slate-600">{p.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section
        ground="depth"
        index="03"
        label="Not yet"
        meta="The honest answer"
        title="Sometimes the right advice is to wait."
        lede="Some files are not ready. A recent overdue, banking that does not yet reconcile with declared income, or property documentation that is incomplete. Submitting anyway wastes your time and leaves a mark on your credit report."
      >
        <Reveal>
          <StatedLimit
            tone="dark"
            title="What happens if we say not yet"
            className="mt-12 measure"
          >
            We tell you exactly what stands in the way, what would change it, and
            roughly how long that takes. Then you are welcome back — with nothing
            captured, nothing owed, and no follow-up calls.
          </StatedLimit>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/process/documents" size="lg" arrow>
              See the document checklist
            </Button>
            <Button href={COMPANY.contact.whatsappHref} size="lg" variant="onDark">
              Ask a question on WhatsApp
            </Button>
          </div>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.customer} />
      <StickyCta href="/tools/eligibility" label="Check your eligibility" />
    </>
  );
}
