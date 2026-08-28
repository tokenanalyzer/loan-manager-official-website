import Link from "next/link";
import type { Metadata } from "next";
import {
  ATTRIBUTION,
  COMPANY,
  IDENTITY,
  LIMITS,
  DECLARATIONS,
  VALUES,
  PRODUCTS,
  RIGOUR,
  LEADERSHIP,
  WHY_TRUST,
  WHY_TRUST_INTRO,
  TESTIMONIALS,
} from "@/content/company";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LedgerLine } from "@/components/ui/LedgerLine";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ProcessTrack } from "@/components/ui/ProcessTrack";
import { EstimatorPanel } from "@/components/ui/EstimatorPanel";
import { CredentialCard } from "@/components/ui/CredentialCard";
import { TestimonialPanel } from "@/components/ui/TestimonialPanel";
import { AppSection } from "@/components/ui/AppSection";
import { AllAreasWeServe } from "@/components/ui/AllAreasWeServe";
import { CATEGORY_ICON_BY_SLUG } from "@/components/ui/CategoryIcons";
import { ParallaxGlow } from "@/components/ui/ParallaxGlow";
import { HeroLogoStage } from "@/components/ui/HeroLogoStage";

export const metadata: Metadata = {
  title: "Home Loan, Personal Loan & Business Loan Agent in Thane, Mumbai & Navi Mumbai",
  description:
    `${COMPANY.brand} prepares your loan application to professional standard and submits it to a suitable ` +
    `partner Bank or NBFC in Thane, Mumbai & Navi Mumbai. Not a bank. Not an NBFC. We do not lend.`,
  alternates: { canonical: "/", languages: { "en-IN": "/", "hi-IN": "/hi" } },
};

const Shell = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mx-auto max-w-[1320px] px-5 sm:px-8 ${className}`}>
    {children}
  </div>
);

export default function HomePage() {
  return (
    <>
      {/* ══ 01 · HERO ══ Purpose: state what this is inside five seconds */}
      <section className="relative grad-depth text-white overflow-hidden">
        <ParallaxGlow
          className="pointer-events-none absolute -top-1/3 left-1/2 h-[70rem] w-[70rem] rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(29,111,242,0.32) 0%, transparent 62%)",
            marginLeft: "-35rem",
          }}
        />
        <ParallaxGlow
          className="pointer-events-none absolute top-1/4 right-0 h-[46rem] w-[46rem] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(27,46,159,0.4) 0%, transparent 64%)",
            marginRight: "-18rem",
          }}
        />

        <Shell className="relative pt-20 pb-14 md:pt-24 md:pb-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            <div className="order-1">
              <Reveal>
                <p className="font-mono text-mono-label uppercase text-blue-300">
                  Loan facilitation · DSA · India
                </p>
                <h1 className="mt-5 text-display-xl max-w-[17ch]">
                  One application,
                  <br />
                  <span className="text-blue-300">prepared properly.</span>
                </h1>
                <p className="mt-6 text-body-lg text-white/72 measure">
                  Most loan rejections are preparation failures, not eligibility
                  failures. We verify and organise your documents, then submit one
                  application to the partner Bank or NBFC suited to your profile.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/tools/eligibility" size="lg" arrow>
                    Check your eligibility
                  </Button>
                  <Button href="/process" size="lg" variant="onDark">
                    See how it works
                  </Button>
                </div>
                <p className="mt-10 border-t border-white/14 pt-6 text-caption text-white/45 max-w-[72ch]">
                  {COMPANY.brand} is operated by {COMPANY.legalName}. Not a bank.
                  Not an NBFC. We do not lend.
                </p>
              </Reveal>
            </div>
            <div className="order-2">
              <HeroLogoStage />
            </div>
          </div>
        </Shell>
      </section>

      {/* ══ VALUES ══ */}
      <section className="section-y bg-surface">
        <Shell>
          <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {VALUES.map((v, i) => (
              <RevealItem key={v.name}>
                <Card className="h-full p-7 lg:p-8">
                  <span
                    aria-hidden
                    className="grid size-9 place-items-center rounded-md grad-signal font-mono text-[0.75rem] font-bold text-white"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-6 text-h3">{v.name}</h2>
                  <p className="mt-2 text-caption text-slate-600">{v.body}</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Shell>
      </section>

      {/* ══ 02 · SERVICES ══ Purpose: route by intent
          Bottom padding trimmed from the shared section-y default — this
          section's own trailing content ("Areas we serve") plus the next
          section's own top padding was leaving a large unstyled gap at the
          boundary. Top padding is untouched. */}
      <section className="pt-20 md:pt-32 lg:pt-40 pb-10 md:pb-16 lg:pb-20 bg-canvas">
        <Shell>
          <Reveal>
            <LedgerLine index="02" label="Services" meta="Seven routes" />
            <h2 className="mt-12 text-h1 max-w-[16ch]">
              What brings you here today?
            </h2>
            <p className="mt-6 text-body-lg text-slate-600 measure">
              Choose the route closest to your situation. Nothing on this page
              asks for your details.
            </p>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => {
              const CategoryIcon = CATEGORY_ICON_BY_SLUG[p.slug];
              return (
              <RevealItem key={p.slug}>
                <Link href={`/services/${p.slug}`} className="block h-full group">
                  <Card interactive accent={p.token} className="h-full p-8 pt-9">
                    {CategoryIcon && (
                      <span
                        aria-hidden
                        className="grid size-10 place-items-center rounded-md bg-blue-500/[0.07] text-blue-600
                          transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-110"
                      >
                        <CategoryIcon className="size-5" />
                      </span>
                    )}
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <h3 className="text-h3">{p.name}</h3>
                      {p.priority === 1 && (
                        <span className="mt-1 shrink-0 rounded-sm bg-blue-500/10 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-blue-600">
                          Core
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-body text-slate-600">{p.summary}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-caption font-semibold text-blue-600">
                      Explore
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
            <div className="mt-16 border-t border-line pt-12">
              <h3 className="text-h3">Areas we serve</h3>
              <div className="mt-8">
                <AllAreasWeServe />
              </div>
            </div>
          </Reveal>
        </Shell>
      </section>

      {/* ══ 03 · PROCESS ══ Purpose: demonstrate the mechanism */}
      <section className="section-y bg-surface">
        <Shell>
          <Reveal>
            <LedgerLine index="03" label="Process" meta="Four stages" />
            <h2 className="mt-12 text-h1 max-w-[18ch]">
              The whole process, before you commit to any of it.
            </h2>
          </Reveal>

          <ProcessTrack />

          <Reveal>
            <StatedLimit className="mt-14 measure" lead={LIMITS.approvalLead}>{LIMITS.approval}</StatedLimit>
          </Reveal>
        </Shell>
      </section>

      {/* ══ 04 · WHY TRUST ══ Purpose: the honest pre-launch credibility case */}
      <section className="section-y bg-linen">
        <Shell>
          <Reveal>
            <LedgerLine index="04" label="Why trust us" meta="Pre-launch, in the open" />
            <h2 className="mt-12 text-h1 max-w-[20ch]">
              Why trust a company this new?
            </h2>
            <p className="mt-6 text-body-lg text-slate-600 measure">{WHY_TRUST_INTRO}</p>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_TRUST.map((w) => (
              <RevealItem key={w.title}>
                <Card className="h-full p-7">
                  <h3 className="text-h3">{w.title}</h3>
                  <p className="mt-3 text-body text-slate-600">{w.body}</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>

          {TESTIMONIALS.length > 0 && (
            <Reveal>
              <div className="mt-14">
                <span className="font-mono text-mono-label uppercase text-slate-400">
                  From early customers
                </span>
                <div className="mt-6">
                  <TestimonialPanel />
                </div>
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="mt-14 flex flex-wrap gap-3">
              <Button href="/tools/eligibility" arrow>
                Check your eligibility
              </Button>
              <Button href="/about/how-we-are-paid" variant="secondary">
                Read the full disclosure
              </Button>
            </div>
          </Reveal>
        </Shell>
      </section>

      {/* ══ 05 · RIGOUR ══ Purpose: prove distribution quality to lenders
          Bottom padding trimmed — same boundary-gap fix as Services above. */}
      <section className="pt-20 md:pt-32 lg:pt-40 pb-10 md:pb-16 lg:pb-20 grad-depth text-white">
        <Shell>
          <Reveal>
            <LedgerLine
              index="05"
              label="Rigour"
              meta="Operating standards"
              tone="dark"
            />
            <h2 className="mt-12 text-h1 max-w-[19ch]">
              How a file is prepared, handled and protected.
            </h2>
            <p className="mt-6 text-body-lg text-white/70 measure">
              The standards a partner Bank or NBFC is entitled to expect from a
              distribution partner — and that a customer is entitled to expect
              from anyone holding their documents. Your application data and
              documents are shared with the partner Bank or NBFC evaluating it,
              solely so they can decide on your loan. We do not sell personal
              information to third parties for their own marketing purposes.
            </p>
          </Reveal>

          <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2">
            {RIGOUR.map((r) => (
              <RevealItem key={r.label} className="glass rounded-xl p-8 md:p-10">
                <span className="font-mono text-mono-label uppercase text-blue-300">
                  {r.label}
                </span>
                <h3 className="mt-4 text-h3">{r.title}</h3>
                <p className="mt-3 text-body text-white/65">{r.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Shell>
      </section>

      {/* ══ 05 · ESTIMATOR ══ Purpose: value with zero data taken
          Bottom padding trimmed — same boundary-gap fix as Services above. */}
      <section className="pt-20 md:pt-32 lg:pt-40 pb-10 md:pb-16 lg:pb-20 bg-linen">
        <Shell>
          <Reveal>
            <LedgerLine index="06" label="Estimator" meta="Runs in your browser" />
            <h2 className="mt-12 text-h1 max-w-[17ch]">
              Understand the numbers before you speak to anyone.
            </h2>
            <div className="mt-12">
              <EstimatorPanel />
            </div>
          </Reveal>
        </Shell>
      </section>

      {/* ══ 06 · DECLARATION ══ Purpose: limits, stated beside the payment conversation */}
      <section className="section-y bg-canvas">
        <Shell>
          <Reveal>
            <LedgerLine index="07" label="Declaration" meta="What we are" />
            <h2 className="mt-12 text-h1 max-w-[20ch]">
              We state our limits before we state our services.
            </h2>
            <p className="mt-6 text-body-lg text-slate-600 measure">
              {IDENTITY.what}
            </p>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {DECLARATIONS.map((d) => (
              <RevealItem key={d.title}>
                <Card className="h-full p-8">
                  <span
                    aria-hidden
                    className="block h-1 w-11 rounded-full grad-signal"
                  />
                  <h3 className="mt-6 text-h2">{d.title}</h3>
                  <p className="mt-3 text-body text-slate-600">{d.body}</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Shell>
      </section>

      {/* ══ 07 · TRANSPARENCY ══ Purpose: answer the hostile question first */}
      <section className="section-y bg-surface">
        <Shell>
          <Reveal>
            <LedgerLine index="08" label="Transparency" meta="How we are paid" />
          </Reveal>
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <Reveal>
                <h2 className="text-display max-w-[12ch]">You pay us nothing.</h2>
                <p className="mt-8 text-body-lg text-slate-600 measure">
                  {LIMITS.compensation}
                </p>
                <p className="mt-5 text-body-lg text-slate-600 measure">
                  We publish this because it is the question every informed
                  customer asks privately: if the banks pay you, are you sending
                  me where it pays you most? The answer belongs on the front of
                  the building, not buried in a policy page.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button href="/about/how-we-are-paid" variant="secondary" arrow>
                    Read the full disclosure
                  </Button>
                  <Button href="/services/personal-loan#reward" variant="secondary">
                    Personal Loan reward
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal className="lg:pt-4">
              <StatedLimit title="Your agreement is with the lender">
                {LIMITS.agreement}
              </StatedLimit>
            </Reveal>
          </div>
        </Shell>
      </section>

      {/* ══ 08 · LEADERSHIP ══ Purpose: named accountability
          Compact top/bottom padding — the previous section-y default left a
          noticeable empty gap both entering and leaving this section, out of
          proportion to how little vertical space the (now much smaller)
          credential cards actually need. */}
      <section className="pt-14 md:pt-20 lg:pt-24 pb-14 md:pb-20 lg:pb-24 bg-canvas">
        <Shell>
          <Reveal>
            <LedgerLine index="09" label="Leadership" meta="Accountability" />
            <h2 className="mt-12 text-h1 max-w-[18ch]">
              Named people, with defined responsibilities.
            </h2>
          </Reveal>
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:max-w-[820px]">
            {LEADERSHIP.map((p, i) => (
              <RevealItem key={p.role}>
                <CredentialCard person={p} energyDelay={i * 0.35} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Shell>
      </section>

      {/* ══ 10 · APP ══ Purpose: the product, not just the service
          Bottom padding trimmed — same boundary-gap fix as the four
          sections above. The Android sub-section's own content is
          shorter than the section's fixed section-y bottom padding was
          sized for, which was leaving an empty gap before Contact (same
          grad-depth background, no visual break). Top padding, and
          everything inside <AppSection />, is untouched. */}
      <section className="pt-20 md:pt-32 lg:pt-40 pb-10 md:pb-16 lg:pb-20 grad-depth text-white">
        <Shell>
          <Reveal>
            <LedgerLine index="10" label="The app" meta="Customer portal live now" tone="dark" />
            <h2 className="mt-12 text-h1 max-w-[19ch]">
              Track your application, wherever you are.
            </h2>
          </Reveal>
          <div className="mt-14">
            <AppSection />
          </div>
        </Shell>
      </section>

      {/* ══ 11 · CONTACT ══ Purpose: convert */}
      <section className="section-y grad-depth text-white">
        <Shell>
          <Reveal>
            <LedgerLine index="11" label="Contact" meta="Get in touch" tone="dark" />
            <h2 className="mt-12 text-h1 max-w-[19ch]">
              Ask one question. You will get an answer, not a pitch.
            </h2>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                key: "WhatsApp",
                title: "Message us",
                body: "Send a question, a document photo, or describe your situation.",
                promise: "Replies within 2 working hours",
                href: COMPANY.contact.whatsappHref,
              },
              {
                key: "Telephone",
                title: COMPANY.contact.phone,
                body: "If you would rather talk it through, call us directly.",
                promise: COMPANY.contact.hours,
                href: COMPANY.contact.phoneHref,
              },
              {
                key: "Email",
                title: COMPANY.contact.email,
                body: "For detailed enquiries and document questions.",
                promise: "Replied within one working day",
                href: `mailto:${COMPANY.contact.email}`,
              },
            ].map((ch) => (
              <RevealItem key={ch.key}>
                <a
                  href={ch.href}
                  className="glass flex h-full flex-col rounded-xl p-8
                    transition-colors duration-[320ms] hover:bg-white/[0.06]"
                >
                  <span className="font-mono text-mono-label uppercase text-blue-300">
                    {ch.key}
                  </span>
                  <span className="mt-4 block text-h3 break-words">{ch.title}</span>
                  <span className="mt-3 text-body text-white/65">{ch.body}</span>
                  <span className="mt-auto pt-6 border-t border-white/16 text-caption font-semibold text-verified-on-dark">
                    {ch.promise}
                  </span>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal>
            <StatedLimit
              tone="dark"
              title="And if the answer is not yet"
              className="mt-10 measure"
            >
              Sometimes the honest answer is to wait. If your file is not ready,
              we will tell you what stands in the way, what would change it, and
              roughly how long that takes — with nothing captured and no
              follow-up calls.
            </StatedLimit>
          </Reveal>
          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-white/14 pt-7">
            <p className="text-caption text-white/55">{ATTRIBUTION.full}</p>
            <Link
              href="/legal/company-information"
              className="link-draw font-mono text-mono-label uppercase text-white/45 transition-colors hover:text-white"
            >
              Company information
            </Link>
          </div>

        </Shell>
      </section>
    </>
  );
}
