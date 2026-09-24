import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCT_DETAIL } from "@/content/products";
import { INSIGHTS } from "@/content/insights";
import { PRODUCTS, LIMITS, COMPANY, PERSONAL_LOAN_REWARD, type ProductSlug } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, Shell } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { PRODUCT_SLUG_TO_APP_CATEGORY_ID } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { ProcessTrack } from "@/components/ui/ProcessTrack";
import { AreasWeServe } from "@/components/ui/AreasWeServe";
import { PageClose, CLOSE } from "@/components/ui/PageClose";
import { StickyCta } from "@/components/ui/StickyCta";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

/**
 * PRODUCTS is a fixed, editorially-controlled list — a new product slug
 * only ever appears via a code change and rebuild, never at request time.
 * Without this, Next.js 16 treats any unlisted slug as an ISR fallback
 * path: notFound() still renders the not-found.tsx UI, but the response
 * ships as a "successful" prerender (x-nextjs-prerender: 1) with HTTP 200,
 * not 404 — the same bug already fixed on /[locationSlug]. `dynamicParams
 * = false` makes Next 404 unlisted slugs at the routing layer itself.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = PRODUCT_DETAIL[slug as ProductSlug];
  if (!d) return {};
  const hiSlug = slug === "home-loan" || slug === "personal-loan" || slug === "business-loan" ? slug : null;
  return {
    title: d.seo.title,
    description: d.seo.description,
    alternates: {
      canonical: `/services/${d.slug}`,
      ...(hiSlug && { languages: { "en-IN": `/services/${d.slug}`, "hi-IN": `/hi/services/${hiSlug}` } }),
    },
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
  const relatedInsights = INSIGHTS.filter((i) =>
    Array.isArray(i.relatedServiceSlug)
      ? i.relatedServiceSlug.includes(d.slug)
      : i.relatedServiceSlug === d.slug
  );
  const applyCategoryId = PRODUCT_SLUG_TO_APP_CATEGORY_ID[d.slug];
  const applyHref = applyCategoryId ? `/app/login?categoryId=${applyCategoryId}` : "/app/login";

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  /**
   * A plain Service node — accurate and safe: it describes a facilitation
   * service without implying we are the lender, a financial product, or a
   * bank. `provider` references the same Organization node by @id (see
   * app/(marketing)/layout.tsx) rather than repeating it.
   */
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${d.name} facilitation`,
    name: `${d.name} facilitation`,
    description: d.statement,
    provider: { "@id": `${COMPANY.siteUrl}/#organization` },
    areaServed: ["Thane", "Mumbai", "Navi Mumbai"].map((name) => ({
      "@type": "City",
      name,
    })),
    url: `${COMPANY.siteUrl}/services/${d.slug}`,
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
          <Button href={applyHref} size="lg" arrow>
            Apply Now
          </Button>
          <Button href={`/tools/eligibility?product=${d.slug}`} size="lg" variant="onDark">
            Check your eligibility
          </Button>
          <Button href="/contact" size="lg" variant="onDark">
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
            <p className="measure mt-4 text-caption text-slate-500">
              <Link href="/about/how-we-are-paid" className="link-draw text-blue-600">
                How we are paid
              </Link>{" "}
              and{" "}
              <Link href="/about/leadership" className="link-draw text-blue-600">
                who is accountable for this file
              </Link>{" "}
              are both published openly.
            </p>
          </Reveal>
        </Shell>
      </div>

      {/* Who it suits — and who it does not */}
      <Section
        ground="canvas"
        index="02"
        label="Suitability"
        meta="Both directions"
        title="Who this suits — and who it does not."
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

      {/* Personal Loan reward — active, product-specific, never framed as coming from the lender */}
      {d.slug === "personal-loan" && PERSONAL_LOAN_REWARD.active && (
        <section id="reward" className="section-y bg-linen">
          <Shell>
            <Reveal>
              <span className="font-mono text-mono-label uppercase text-blue-600">
                A reward, paid by us
              </span>
              <h2 className="mt-4 text-h1 max-w-[20ch]">{PERSONAL_LOAN_REWARD.headline}</h2>
              <p className="mt-6 text-body-lg text-slate-600 measure">
                {PERSONAL_LOAN_REWARD.summary}
              </p>
            </Reveal>
            <Reveal>
              <Card className="mt-10 p-8">
                <span className="font-mono text-mono-label uppercase text-slate-400">
                  Terms
                </span>
                <ul className="mt-5 space-y-3">
                  {PERSONAL_LOAN_REWARD.terms.map((t) => (
                    <li key={t} className="flex gap-3 text-body text-slate-600">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link
                    href="/legal/terms#personal-loan-reward"
                    className="link-draw font-mono text-mono-label uppercase text-blue-600"
                  >
                    Full Terms & Conditions
                  </Link>
                </div>
              </Card>
            </Reveal>
          </Shell>
        </section>
      )}

      {/* What LENDERS assess — never framed as our assessment */}
      <Section
        ground="surface"
        index="03"
        label="Assessment"
        meta="By the lender"
        title="What lending institutions typically assess."
        lede="We do not assess your eligibility. This is what the institutions receiving your file generally look at, so you know what your application is being read against."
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
        lede="Most rejections are preparation failures, not eligibility failures. Every one of these is cheaper to fix before submission than after a decline."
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
        lede="Requirements differ by institution and by profile. This is the working set — gather these and the preparation stage moves quickly."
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
          <div className="mt-12">
            <AreasWeServe productSlug={d.slug} />
          </div>
        </Reveal>
      </Section>

      {/* Process */}
      <Section
        ground="surface"
        index="06"
        label="Process"
        meta="Four stages"
        title={`How we handle a ${d.name.toLowerCase()} file.`}
      >
        <ProcessTrack />
      </Section>

      {/* FAQ */}
      <Section
        ground="canvas"
        index="07"
        label="Questions"
        meta="Asked honestly"
        title="Questions people ask us."
      >
        <div className="mt-12 max-w-[860px]">
          <Reveal>
            <Accordion items={d.faqs} />
          </Reveal>
        </div>
      </Section>

      {/* Next step + related */}
      <Section ground="depth" index="08" label="Next step" meta="No commitment">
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
              {relatedInsights.length > 0 && (
                <>
                  <span className="font-mono text-mono-label uppercase text-white/40">
                    Related reading
                  </span>
                  <ul className="mt-6 mb-10 divide-y divide-white/14 border-y border-white/14">
                    {relatedInsights.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/insights/${a.slug}`}
                          className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-blue-300"
                        >
                          <span className="text-h3">{a.title}</span>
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
                </>
              )}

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

              <div className="mt-6">
                <Link
                  href="/tools/emi"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-blue-300"
                >
                  <span className="text-h3">Estimate the EMI</span>
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <span hidden aria-hidden data-product-token={product.token} />
      <PageClose {...CLOSE.customer} />
      <StickyCta href={`/tools/eligibility?product=${d.slug}`} label="Check your eligibility" />
    </>
  );
}
