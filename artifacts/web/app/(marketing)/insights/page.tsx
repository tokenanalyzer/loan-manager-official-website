import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHTS } from "@/content/insights";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical, plainly written guidance on borrowing in India — why applications get rejected, how self-employed income is read, product comparisons, and the true costs lenders don't lead with.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Insights"
        meta="Ungated"
        title="What we know, written down."
        lede="Nothing here is gated. If you read all of it and then arrange your loan directly with a bank, that is a good outcome."
        crumbs={[{ label: "Insights" }]}
      />
      <Section ground="canvas">
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((a) => (
            <RevealItem key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="group block h-full">
                <Card interactive className="flex h-full flex-col p-8">
                  <span className="font-mono text-mono-label uppercase text-blue-600">
                    {a.cluster} · {a.readingTime}
                  </span>
                  <h2 className="mt-5 text-h3">{a.title}</h2>
                  <p className="mt-3 text-body text-slate-600">{a.summary}</p>
                  <span className="mt-auto pt-7 font-mono text-mono-label uppercase text-slate-400">
                    Reviewed {a.reviewed}
                  </span>
                </Card>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <StatedLimit title="Editorial policy" className="mt-14 measure">
            Every article carries a named author, a named reviewer and a review
            date. Financial guidance is general and does not account for your
            individual circumstances. Nothing here is an offer, and approval
            remains the lending institution&rsquo;s decision alone.
          </StatedLimit>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.learn} />

    </>
  );
}
