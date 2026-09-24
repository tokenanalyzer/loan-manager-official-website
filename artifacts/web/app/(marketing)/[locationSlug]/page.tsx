import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCATIONS } from "@/content/locations";
import { LIMITS, COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ locationSlug: l.slug }));
}

/**
 * LOCATIONS is a fixed, editorially-controlled list (3 cities x 3 products,
 * content/locations.ts) — a new one only ever appears via a code change and
 * rebuild, never at request time. Without this, Next.js 16 treats any
 * unlisted locationSlug as an ISR fallback path: notFound() still renders
 * the not-found.tsx UI, but the response ships as a "successful" prerender
 * (x-nextjs-prerender: 1) with HTTP 200, not 404 — confirmed via `next
 * start` (not a Vercel/Cloudflare edge artifact). `dynamicParams = false`
 * makes Next 404 unlisted params at the routing layer itself, matching how
 * a genuinely nonexistent route already behaves (e.g. /foo/bar/baz).
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}): Promise<Metadata> {
  const { locationSlug } = await params;
  const l = LOCATIONS.find((x) => x.slug === locationSlug);
  if (!l) return {};
  return {
    title: l.h1,
    description: l.lede,
    alternates: { canonical: `/${l.slug}` },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}) {
  const { locationSlug } = await params;
  const l = LOCATIONS.find((x) => x.slug === locationSlug);
  if (!l) notFound();

  const sameProduct = LOCATIONS.filter((x) => x.productSlug === l.productSlug && x.slug !== l.slug);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: l.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  /**
   * City-scoped Service node — mirrors the pattern already used on
   * /services/[slug] (that one covers all 3 cities; this one is scoped to
   * the single city this page is actually about), so this specific page
   * carries its own local-entity signal instead of relying solely on the
   * site-wide LocalBusiness node.
   */
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${l.productName} facilitation`,
    name: `${l.productName} facilitation in ${l.city}`,
    description: l.lede,
    provider: { "@id": `${COMPANY.siteUrl}/#organization` },
    areaServed: { "@type": "City", name: l.city },
    url: `${COMPANY.siteUrl}/${l.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <PageHeader
        index="01"
        label={`${l.productName} · ${l.city}`}
        meta="Local facilitation"
        title={l.h1}
        lede={l.lede}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: l.productName, href: `/services/${l.productSlug}` },
          { label: l.city },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={`/tools/eligibility?product=${l.productSlug}&city=${encodeURIComponent(l.city)}`} size="lg" arrow>
            Check your eligibility
          </Button>
          <Button href={`/services/${l.productSlug}`} size="lg" variant="onDark">
            Full {l.productName} details
          </Button>
        </div>
      </PageHeader>

      <div className="bg-canvas pt-14">
        <Section ground="canvas">
          <Reveal>
            <StatedLimit className="measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
          </Reveal>
        </Section>
      </div>

      <Section ground="surface" index="02" label="Local context" meta={l.city} title={`What's specific to ${l.city}.`}>
        <Reveal>
          <p className="mt-12 text-body-lg text-slate-600 measure">{l.localNote}</p>
        </Reveal>
      </Section>

      <Section ground="canvas" index="03" label="Questions" meta={l.city} title={`${l.productName} questions specific to ${l.city}.`}>
        <div className="mt-12 max-w-[860px]">
          <Reveal><Accordion items={l.faqs} /></Reveal>
        </div>
      </Section>

      {sameProduct.length > 0 && (
        <Section ground="surface" index="04" label="Nearby" meta="Same product">
          <Reveal>
            <p className="mt-12 text-body text-slate-600">
              {l.productName} facilitation is also available in:
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {sameProduct.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/${o.slug}`}
                    className="inline-block rounded-md border border-line bg-canvas px-4 py-2.5 text-caption font-medium text-ink
                      transition-colors hover:border-blue-500 hover:text-blue-600"
                  >
                    {o.city}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}

      <PageClose {...CLOSE.customer} />
    </>
  );
}
