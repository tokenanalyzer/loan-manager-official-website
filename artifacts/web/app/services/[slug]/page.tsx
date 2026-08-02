import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCT_DETAIL } from "@/content/products";
import { PRODUCTS, LIMITS, COMPANY, type ProductSlug } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, Shell } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { ProcessTrack } from "@/components/ui/ProcessTrack";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = PRODUCT_DETAIL[slug as ProductSlug];
  if (!d) return {};
  return {
    title: d.seo.title,
    description: d.seo.description,
    alternates: { canonical: `/services/${d.slug}` },
    openGraph: { title: `${d.seo.title} — ${COMPANY.brand}`, description: d.seo.description },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = PRODUCT_DETAIL[slug as ProductSlug];
  if (!d) notFound();

  const product = PRODUCTS.find((p) => p.slug === d.slug)!;
  const others = PRODUCTS.filter((p) => p.slug !== d.slug).slice(0, 3);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageHeader
        index="01"
        label={d.name}
        meta="Facilitation"
        title={d.name}
        lede={d.statement}
        crumbs={[{ label: "Services", href: "/services" }, { label: d.name }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/contact" size="lg" arrow>
            Talk to an advisor
          </Button>
          <Button href="/process/documents" size="lg" variant="onDark">
            Document checklist
          </Button>
        </div>
      </PageHeader>

      {/* Stated limit sits immediately below the header — before any benefit */}
      <div className="bg-canvas pt-14">
        <Shell>
          <Reveal>
            <StatedLimit className="measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
          </Reveal>
        </Shell>
      </div>

      {/* Who it suits — and who it does not */}
      <Section
        ground="canvas"
        index="02"
        label="Suitability"
        meta="Both directions"
        title="Who this suits — and who it does not." className="defer-paint"
      >
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8">
              <span className="font-mono text-mono-label uppercase text-verified">
                This may suit you if
              </span>
              <ul className="mt-6 space-y-4">
                {d.suits.map((s) => (
                  <li key={s} className="flex gap-3 text-body text-slate-600">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-verified" />
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="h-full p-8">
              <span className="font-mono text-mono-label uppercase text-attention">
                Consider something else if
              </span>
              <ul className="mt-6 space-y-4">
                {d.doesNotSuit.map((s) => (
                  <li key={s} className="flex gap-3 text-body text-slate-600">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-attention" />
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* What LENDERS assess — never framed as our assessment */}
      <Section
        ground="surface"
        index="03"
        label="Assessment"
        meta="By the lender"
        title="What lending institutions typically assess."
        lede="We do not assess your eligibility. This is what the institutions receiving your file generally look at, so you know what your application is being read against." className="defer-paint"
      >
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {d.assessment.map((a) => (
            <RevealItem key={a.title}>
              <Card className="h-full p-8">
                <h3 className="text-h3">{a.title}</h3>
                <p className="mt-3 text-body text-slate-600">{a.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* The block no competitor writes */}
      <Section
        ground="depth"
        index="04"
        label="Failure modes"
        meta="Told plainly"
        title="Common reasons applications like this fail."
        lede="Most rejections are preparation failures, not eligibility failures. Every one of these is cheaper to fix before submission than after a decline." className="defer-paint"
      >
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {d.failures.map((f, i) => (
            <RevealItem key={f.title}>
              <div className="glass h-full rounded-xl p-8">
                <span className="font-mono text-mono-label uppercase text-attention-on-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h3">{f.title}</h3>
                <p className="mt-3 text-body text-white/65">{f.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Documents */}
      <Section
        ground="canvas"
        index="05"
        label="Documents"
        meta="What to gather"
        title="Documents typically required."
        lede="Requirements differ by institution and by profile. This is the working set — gather these and the preparation stage moves quickly." className="defer-paint"
      >
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {d.documents.map((g) => (
            <RevealItem key={g.group}>
              <Card className="h-full p-8">
                <h3 className="text-h3">{g.group}</h3>
                <ul className="mt-6 divide-y divide-line">
                  {g.items.map((it) => (
                    <li key={it} className="py-3 text-body text-slate-600">
                      {it}
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <div className="mt-10">
            <Button href="/process/documents" variant="secondary" arrow>
              Full document checklist
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* Process */}
      <Section
        ground="surface"
        index="06"
        label="Process"
        meta="Four stages"
        title={`How we handle a ${d.name.toLowerCase()} file.`} className="defer-paint"
      >
        <ProcessTrack />
      </Section>

      {/* FAQ */}
      <Section
        ground="canvas"
        index="07"
        label="Questions"
        meta="Asked honestly"
        title="Questions people ask us." className="defer-paint"
      >
        <div className="mt-12 max-w-[860px]">
          <Reveal>
            <Accordion items={d.faqs} />
          </Reveal>
        </div>
      </Section>

      {/* Next step + related */}
      <Section ground="depth" index="08" label="Next step" meta="No commitment" className="defer-paint">
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-h1 max-w-[16ch]">
                Ask one question about your {d.name.toLowerCase()}.
              </h2>
              <p className="mt-6 text-body-lg text-white/70 measure">
                You will get an answer, not a pitch. If your file is not ready,
                we will tell you what stands in the way and roughly how long it
                takes to fix — with nothing captured.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact" size="lg" arrow>
                  Talk to an advisor
                </Button>
                <Button
                  href={COMPANY.contact.whatsappHref}
                  size="lg"
                  variant="onDark"
                >
                  WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div>
              <span className="font-mono text-mono-label uppercase text-white/40">
                Other services
              </span>
              <ul className="mt-6 divide-y divide-white/14 border-y border-white/14">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/services/${o.slug}`}
                      className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-blue-300"
                    >
                      <span className="text-h3">{o.name}</span>
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <span hidden aria-hidden data-product-token={product.token} />
      <PageClose {...CLOSE.customer} />

    </>
  );
}
