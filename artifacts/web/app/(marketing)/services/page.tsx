import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS, LIMITS } from "@/content/company";
import { PRODUCT_DETAIL } from "@/content/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { AllAreasWeServe } from "@/components/ui/AllAreasWeServe";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Seven loan facilitation services: home loan, loan against property, business, personal, education, vehicle and balance transfer. The lender decides approval and terms.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Services"
        meta="Seven routes"
        title="What brings you here today?"
        lede="Choose the route closest to your situation. Every page states what the product suits, what it does not, and the reasons applications like it usually fail."
        crumbs={[{ label: "Services" }]}
      />

      <Section ground="canvas">
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => {
            const d = PRODUCT_DETAIL[p.slug];
            return (
              <RevealItem key={p.slug}>
                <Link href={`/services/${p.slug}`} className="group block h-full">
                  <Card interactive accent={p.token} className="h-full p-9 pt-10">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-h2">{p.name}</h2>
                      {p.priority === 1 && (
                        <span className="mt-1.5 shrink-0 rounded-sm bg-blue-500/10 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-blue-600">
                          Core
                        </span>
                      )}
                    </div>
                    <p className="mt-4 text-body text-slate-600 measure">
                      {d.statement}
                    </p>
                    <div className="mt-7 border-t border-line pt-5">
                      <span className="font-mono text-mono-label uppercase text-slate-400">
                        Most common failure
                      </span>
                      <p className="mt-2 text-caption text-slate-600">
                        {d.failures[0]?.title}
                      </p>
                    </div>
                    <span className="mt-7 inline-flex items-center gap-2 text-caption font-semibold text-blue-600">
                      Read the full page
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </Card>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal>
          <StatedLimit className="mt-14 measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
        </Reveal>
      </Section>

      <Section
        ground="surface"
        index="02"
        label="Local facilitation"
        title="Areas we serve across Mumbai MMR."
        lede="We prepare and submit loan files for properties and businesses situated across Thane, Mumbai, and Navi Mumbai."
      >
        <div className="mt-12">
          <Reveal>
            <AllAreasWeServe />
          </Reveal>
        </div>
      </Section>

      <PageClose {...CLOSE.customer} />

    </>
  );
}
