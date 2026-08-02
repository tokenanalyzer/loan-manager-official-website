import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ChecklistBuilder } from "@/components/ui/ChecklistBuilder";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Document checklist",
  description:
    "A working document checklist for every loan type, by employment. Free, ungated, printable and shareable. No email or phone number required.",
  alternates: { canonical: "/process/documents" },
};

const WHY = [
  { t: "Why lenders ask for three years of ITR", b: "They are reading consistency, not the highest figure. A single strong year against two weak ones reads as volatility." },
  { t: "Why bank statements must cover every account", b: "Partial banking gives an incomplete picture, and an incomplete picture is assessed conservatively." },
  { t: "Why the title chain matters more than the sale deed", b: "The current deed proves the last transfer. The chain proves every one before it, which is what legal verification examines." },
  { t: "Why we check documents against each other", b: "The most common cause of a returned file is not a missing document — it is two documents that disagree." },
];

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        index="02"
        label="Documents"
        meta="Ungated"
        title="Exactly what you will need."
        lede="Choose your loan type and employment. Print it, tick it off, send it to yourself on WhatsApp. We ask for nothing in return."
        crumbs={[{ label: "How it works", href: "/process" }, { label: "Documents" }]}
      />

      <Section ground="canvas" className="defer-paint">
        <Reveal>
          <ChecklistBuilder />
          <StatedLimit title="Requirements vary" className="mt-12 measure">
            Each lending institution sets its own documentation requirements and
            revises them from time to time. This is the working set we prepare
            from; the receiving institution may ask for more.
          </StatedLimit>
        </Reveal>
      </Section>

      <Section
        ground="surface"
        index="03"
        label="Reasoning"
        meta="Why each is asked"
        title="Why lenders ask for what they ask for."
        lede="Documentation feels arbitrary until you know what is being read. Four things worth understanding before you gather anything." className="defer-paint"
      >
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {WHY.map((w) => (
            <RevealItem key={w.t}>
              <Card className="h-full p-8">
                <h3 className="text-h3">{w.t}</h3>
                <p className="mt-3 text-body text-slate-600">{w.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <PageClose {...CLOSE.customer} />

    </>
  );
}
