import type { Metadata } from "next";
import { LEADERSHIP, COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CredentialCard } from "@/components/ui/CredentialCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "The people accountable at Loan Manager, and what each is responsible for.",
  alternates: { canonical: "/about/leadership" },
};

// `worksFor` references the same Organization node the marketing layout
// emits on every page (by @id) rather than repeating it inline, so Person
// and Organization resolve as one connected graph.
const peopleLd = LEADERSHIP.map((p) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  jobTitle: p.role,
  description: p.accountableFor,
  worksFor: { "@id": `${COMPANY.siteUrl}/#organization` },
  // Only when a real photo exists — the page itself already refuses a stock
  // substitute (see the "On photography" note below), and the schema
  // shouldn't claim an image the page doesn't actually show.
  ...(p.photo && { image: `${COMPANY.siteUrl}${p.photo}` }),
}));

export default function LeadershipPage() {
  return (
    <>
      {peopleLd.map((ld) => (
        <script
          key={ld.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <PageHeader
        index="01"
        label="Leadership"
        meta="Accountability"
        title="Named people, with defined responsibilities."
        lede="A facilitation company is only as good as the people answerable for it. These are ours, and what each of them owns."
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />
      <Section ground="canvas">
        {/* The page h1 already reads "Named people, with defined responsibilities.";
            this sr-only h2 keeps the heading tree unbroken (h1 → h2 → h3 on each
            card) for assistive tech and Lighthouse's heading-order audit, without
            adding a second visible headline. */}
        <h2 className="sr-only">Leadership</h2>
        <RevealGroup className="grid gap-6 sm:grid-cols-2 max-w-[820px]">
          {LEADERSHIP.map((p) => (
            <RevealItem key={p.role}><CredentialCard person={p} /></RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <StatedLimit title="On photography" className="mt-12 measure">
            Where a photograph has not yet been supplied, these cards render a
            typographic state rather than a stock portrait. We would rather show
            you nothing than show you someone who does not work here.
          </StatedLimit>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.company} />

    </>
  );
}
