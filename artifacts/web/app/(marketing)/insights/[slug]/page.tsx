import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS, INSIGHT_SLUGS } from "@/content/insights";
import { COMPANY, PRODUCTS } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Shell } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LedgerLine } from "@/components/ui/LedgerLine";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export function generateStaticParams() {
  return INSIGHT_SLUGS.map((slug) => ({ slug }));
}

/**
 * INSIGHT_SLUGS is a fixed, editorially-controlled list — a new article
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
  const a = INSIGHTS.find((i) => i.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.summary,
      publishedTime: a.published,
      modifiedTime: a.reviewed,
    },
  };
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((i) => i.slug === slug);
  if (!article) notFound();

  const more = INSIGHTS.filter((i) => i.slug !== article.slug).slice(0, 2);
  const relatedProducts = article.relatedServiceSlug
    ? PRODUCTS.filter((p) =>
        Array.isArray(article.relatedServiceSlug)
          ? article.relatedServiceSlug.includes(p.slug)
          : p.slug === article.relatedServiceSlug
      )
    : [];

  /**
   * YMYL requires visible authorship and review. author/reviewer resolve to
   * real accountable roles — never an invented person.
   */
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    dateModified: article.reviewed,
    author: { "@type": "Organization", name: COMPANY.brand },
    reviewedBy: { "@type": "Organization", name: COMPANY.legalName },
    publisher: {
      "@type": "Organization",
      name: COMPANY.brand,
      legalName: COMPANY.legalName,
    },
  };

  return (
    <>
      <PageHeader
        index="—"
        label={article.cluster}
        meta={article.readingTime}
        title={article.title}
        lede={article.summary}
        crumbs={[
          { label: "Insights", href: "/insights" },
          { label: article.title, href: `/insights/${article.slug}` },
        ]}
      >
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t border-white/14 pt-6">
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Written by
            </dt>
            <dd className="mt-1.5 text-caption text-white/80">{article.author}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Reviewed by
            </dt>
            <dd className="mt-1.5 text-caption text-white/80">{article.reviewer}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Last reviewed
            </dt>
            <dd className="mt-1.5 text-caption text-white/80 tnum">
              {article.reviewed}
            </dd>
          </div>
        </dl>
      </PageHeader>

      <article className="section-y bg-canvas">
        <Shell>
          <div className="measure">
            {article.body.map((b, i) => (
              <section key={b.heading}>
                <h2 className="text-h2 mt-14 first:mt-0 mb-4">{b.heading}</h2>
                {b.paras.map((p, j) => (
                  <p key={j} className="mb-5 text-body text-slate-600">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <StatedLimit className="mt-14" title="This is general information">
              This article explains how lending institutions generally assess
              applications. It is not advice on your specific circumstances, and
              nothing here changes the fact that approval, interest rate, tenure
              and disbursement are decided solely by the lending institution.
            </StatedLimit>

            <div className="mt-8 rounded-lg border border-line bg-surface p-7">
              <p className="font-mono text-mono-label uppercase text-slate-400">
                Continue from here
              </p>
              <p className="mt-3 text-caption text-slate-600">
                {relatedProducts.length > 0 ? (
                  <>
                    See the full{" "}
                    {relatedProducts.map((p, i) => (
                      <span key={p.slug}>
                        {i > 0 && (i === relatedProducts.length - 1 ? " and " : ", ")}
                        <Link href={`/services/${p.slug}`} className="link-draw text-blue-600">
                          {p.name} facilitation details
                        </Link>
                      </span>
                    ))}
                    , or{" "}
                    <Link href="/tools/eligibility" className="link-draw text-blue-600">
                      check your eligibility
                    </Link>{" "}
                    in 2 minutes.
                  </>
                ) : (
                  <>
                    This applies across loan types —{" "}
                    <Link href="/tools/eligibility" className="link-draw text-blue-600">
                      check your eligibility
                    </Link>{" "}
                    for the specific product you have in mind.
                  </>
                )}
              </p>
            </div>

            <div className="mt-8 rounded-lg border border-line bg-surface p-7">
              <p className="font-mono text-mono-label uppercase text-slate-400">
                Editorial standard
              </p>
              <p className="mt-3 text-caption text-slate-600">
                Every article carries a named author, a named reviewer and a
                review date. We correct errors rather than quietly removing
                them. Published {article.published}; last reviewed{" "}
                {article.reviewed}.
              </p>
            </div>
          </div>
        </Shell>
      </article>

      {more.length > 0 && (
        <section className="section-y bg-surface">
          <Shell>
            <Reveal>
              <LedgerLine index="—" label="Continue reading" meta="Related" />
            </Reveal>
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/insights/${m.slug}`}
                    className="group flex items-baseline justify-between gap-6 py-6"
                  >
                    <span>
                      <span className="font-mono text-mono-label uppercase text-blue-600">
                        {m.cluster} · {m.readingTime}
                      </span>
                      <span className="mt-2 block text-h3 group-hover:text-blue-600 transition-colors duration-200">
                        {m.title}
                      </span>
                      <span className="mt-2 block text-caption text-slate-600 measure">
                        {m.summary}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-600"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Button href="/contact" arrow>
                Talk to an advisor
              </Button>
            </div>
          </Shell>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <PageClose {...CLOSE.customer} />

    </>
  );
}
