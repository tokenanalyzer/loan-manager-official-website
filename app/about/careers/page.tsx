import type { Metadata } from "next";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Working at Loan Manager: how we operate, what we expect, and how to reach us about a role.",
  alternates: { canonical: "/about/careers" },
};

const HOW = [
  { t: "We say no to customers", b: "If a file is not ready, we tell the applicant to wait and explain why. Anyone uncomfortable doing that will be uncomfortable here." },
  { t: "The file is the craft", b: "The work is documentation done properly. It is detailed, it is checkable, and it is the entire product." },
  { t: "Language is enforced", b: "We do not promise approval, quote rates, or use urgency. This is written down, applies to every channel including WhatsApp, and is checked." },
  { t: "One person owns the file", b: "Customers are not passed between departments. You keep your files from first call to lender decision." },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Careers"
        meta="Open enquiries"
        title="Careful people, doing detailed work."
        lede="We are a facilitation company. The work is documentation, judgement and follow-through — done to a standard a credit team will not argue with."
        crumbs={[{ label: "About", href: "/about" }, { label: "Careers" }]}
      />

      <Section ground="canvas" index="02" label="How we work" title="What you would be joining." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {HOW.map((h, i) => (
            <RevealItem key={h.t}>
              <Card className="h-full p-8">
                <span className="font-mono text-mono-label uppercase text-blue-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h3">{h.t}</h3>
                <p className="mt-3 text-body text-slate-600">{h.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Designed empty state — no invented roles */}
      <Section ground="surface" index="03" label="Open roles" meta="Current" title="No positions are listed at present." className="defer-paint">
        <Reveal>
          <div className="mt-10 rounded-lg border border-dashed border-line p-10 text-center max-w-[720px]">
            <p className="font-mono text-mono-label uppercase text-slate-400">
              Vacancies
            </p>
            <p className="mt-5 text-body-lg text-slate-600">
              We are not advertising specific roles right now. We do read every
              introduction that arrives, and we keep them.
            </p>
            <div className="mt-8">
              <Button
                href={`mailto:${COMPANY.contact.email}?subject=Introduction`}
                variant="secondary"
                arrow
              >
                Send an introduction
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.company} />

    </>
  );
}
