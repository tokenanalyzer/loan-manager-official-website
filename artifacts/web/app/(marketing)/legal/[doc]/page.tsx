import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEGAL, LEGAL_SLUGS } from "@/content/legal";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Shell } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LedgerLine } from "@/components/ui/LedgerLine";
import { EntityLine, EntityPanel } from "@/components/ui/EntityLine";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export function generateStaticParams() {
  return LEGAL_SLUGS.map((doc) => ({ doc }));
}

/**
 * LEGAL_SLUGS is a fixed, editorially-controlled list — a new document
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
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const d = LEGAL[doc];
  if (!d) return {};
  return {
    title: d.title,
    description: d.summary,
    alternates: { canonical: `/legal/${d.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const d = LEGAL[doc];
  if (!d) notFound();

  const others = LEGAL_SLUGS.filter((s) => s !== d.slug).map((s) => LEGAL[s]!);
  const headingId = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <>
      <PageHeader
        index="—"
        label="Legal"
        meta={`Version ${d.version}`}
        title={d.title}
        lede={d.summary}
        crumbs={[
          { label: "Legal", href: "/legal" },
          { label: d.title, href: `/legal/${d.slug}` },
        ]}
      >
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t border-white/14 pt-6">
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Effective
            </dt>
            <dd className="mt-1.5 text-caption text-white/80">{d.effective}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Version
            </dt>
            <dd className="mt-1.5 text-caption text-white/80 tnum">{d.version}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-label uppercase text-white/45">
              Applies to
            </dt>
            <dd className="mt-1.5 text-caption text-white/80">
              {COMPANY.brand} website and app
            </dd>
          </div>
        </dl>
        <EntityLine variant="full" tone="dark" className="mt-8 measure" />
      </PageHeader>

      <section className="section-y bg-canvas">
        <Shell>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-20">
            {/* Contents — real navigation, not a dumping ground */}
            <nav aria-label="Document contents" className="lg:sticky lg:top-32 lg:self-start">
              <p className="font-mono text-mono-label uppercase text-slate-400">
                Contents
              </p>
              <ol className="mt-5 space-y-1 border-l border-line">
                {d.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${headingId(s.heading)}`}
                      className="block border-l-2 border-transparent -ml-px py-2 pl-4 text-caption
                        text-slate-600 transition-colors duration-200
                        hover:border-blue-500 hover:text-ink"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* The document. Legal text is never small text. */}
            <article className="measure">
              {d.sections.map((s) => (
                <section key={s.heading} id={headingId(s.heading)} className="scroll-mt-32">
                  <h2 className="text-h2 mt-14 first:mt-0 mb-4">{s.heading}</h2>
                  {s.body.map((p, j) => (
                    <p key={j} className="mb-5 text-body text-slate-600">
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              <EntityPanel className="mt-16" />

              <div className="mt-10 rounded-lg border border-line bg-linen p-7">
                <p className="font-mono text-mono-label uppercase text-slate-400">
                  Questions about this document
                </p>
                <p className="mt-3 text-body text-ink">
                  Write to{" "}
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="text-blue-600 underline underline-offset-4"
                  >
                    {COMPANY.contact.email}
                  </a>
                  . For complaints and escalation, contact our grievance officer
                  at{" "}
                  <a
                    href={`mailto:${COMPANY.contact.grievanceEmail}`}
                    className="text-blue-600 underline underline-offset-4"
                  >
                    {COMPANY.contact.grievanceEmail}
                  </a>
                  .
                </p>
              </div>
            </article>
          </div>
        </Shell>
      </section>

      <section className="section-y bg-surface">
        <Shell>
          <Reveal>
            <LedgerLine index="—" label="Other documents" meta="All six" />
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/legal/${o.slug}`}
                  className="group flex items-baseline justify-between gap-6 py-6"
                >
                  <span>
                    <span className="text-h3 group-hover:text-blue-600 transition-colors duration-200">
                      {o.title}
                    </span>
                    <span className="mt-2 block text-caption text-slate-600 measure">
                      {o.summary}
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
        </Shell>
      </section>
      <PageClose {...CLOSE.legal} />

    </>
  );
}
