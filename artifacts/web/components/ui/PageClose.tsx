import Link from "next/link";
import { cn } from "@/lib/utils";
import { COMPANY, ATTRIBUTION } from "@/content/company";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { Shell } from "./Section";

/**
 * PAGE CLOSE
 *
 * Every page ends here, and every page ends deliberately.
 *
 * The failure this replaces: pages that simply stopped, then displayed a legal
 * attribution strip as the final experience. Attribution belongs on the page —
 * but it is a sign-off, not a closing argument.
 *
 * The next step is CONTEXTUAL. A regulator reading a legal document does not
 * need "Talk to an advisor"; a bank on /partners needs a different door from a
 * customer on /services. One generic CTA repeated eighteen times is the exact
 * definition of a template.
 */

export interface CloseAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "onDark";
}

export function PageClose({
  title,
  body,
  actions,
  tone = "dark",
  note,
}: {
  title: string;
  body?: string;
  actions: CloseAction[];
  tone?: "dark" | "light";
  /** Optional quiet line — a caveat or a pointer, never a claim. */
  note?: string;
}) {
  const dark = tone === "dark";

  return (
    // Deliberately not content-visibility:auto — this is the last section on
    // every page, immediately followed by the real <footer>. Measured (via
    // CPU-throttled CDP tracing) an intermittent CLS regression: the
    // content-visibility skip → render transition here occasionally raced
    // with the footer's own layout pass, reporting the footer at a zero-size
    // rect for one frame. The section is small enough that eager rendering
    // costs nothing measurable (TBT stays 0ms sitewide) and removes the race
    // entirely rather than reducing its odds.
    <section
      className={cn(dark ? "grad-depth text-white" : "border-t border-line bg-canvas")}
    >
      <Shell className="py-20 md:py-28">
        <Reveal>
          <h2 className="text-h1 max-w-[19ch]">{title}</h2>

          {body && (
            <p
              className={cn(
                "mt-6 text-body-lg measure",
                dark ? "text-white/70" : "text-slate-600"
              )}
            >
              {body}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {actions.map((a, i) => (
              <Button
                key={a.href + a.label}
                href={a.href}
                size="lg"
                variant={
                  a.variant ?? (i === 0 ? "primary" : dark ? "onDark" : "secondary")
                }
                arrow={i === 0}
              >
                {a.label}
              </Button>
            ))}
          </div>

          {note && (
            <p
              className={cn(
                "mt-8 text-caption measure",
                dark ? "text-white/45" : "text-slate-400"
              )}
            >
              {note}
            </p>
          )}
        </Reveal>

        {/* Sign-off. Present, permanent, and quiet — never the closing argument. */}
        <div
          className={cn(
            "mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t pt-7",
            dark ? "border-white/14" : "border-line"
          )}
        >
          <p
            className={cn(
              "text-caption",
              dark ? "text-white/55" : "text-slate-600"
            )}
          >
            {ATTRIBUTION.full}
          </p>
          <Link
            href="/legal/company-information"
            className={cn(
              "link-draw font-mono text-mono-label uppercase transition-colors",
              dark
                ? "text-white/45 hover:text-white"
                : "text-slate-400 hover:text-ink"
            )}
          >
            Company information
          </Link>
        </div>
      </Shell>
    </section>
  );
}

/** Preset endings, so no page invents its own tone. */
export const CLOSE = {
  customer: {
    title: "Ask one question. You will get an answer, not a pitch.",
    body: `No form first. Message us, call ${COMPANY.contact.phone}, or ask us to call you back at a time you choose.`,
    actions: [
      { label: "Talk to an advisor", href: "/contact" },
      { label: "WhatsApp", href: COMPANY.contact.whatsappHref },
    ] as CloseAction[],
    note: "If your file is not ready, we will say so and tell you what would change it.",
  },
  learn: {
    title: "Understand the process before you commit to it.",
    body: "Everything we know about preparing a file is published, ungated, and free to use.",
    actions: [
      { label: "How it works", href: "/process" },
      { label: "Documents required", href: "/process/documents" },
    ] as CloseAction[],
  },
  lender: {
    title: "For institutions evaluating a distribution partner.",
    body: "Our file preparation standards, access controls and data residency are published in full. We are glad to walk a credit team through them.",
    actions: [
      { label: "Contact us", href: "/contact" },
      { label: "Our operating standards", href: "/technology" },
    ] as CloseAction[],
  },
  legal: {
    title: "Questions about this document?",
    body: "Write to us, or escalate directly to our grievance officer. Complaints are acknowledged and followed through to resolution.",
    actions: [
      { label: "Grievance redressal", href: "/legal/grievance-redressal" },
      { label: "All legal documents", href: "/legal" },
    ] as CloseAction[],
  },
  company: {
    title: "Who we are, and what we do not do.",
    body: "We publish our limits, our process and how we are paid, because a decision this large should not be taken on faith.",
    actions: [
      { label: "What we do not do", href: "/about/what-we-do-not-do" },
      { label: "How we are paid", href: "/about/how-we-are-paid" },
    ] as CloseAction[],
  },
} as const;
