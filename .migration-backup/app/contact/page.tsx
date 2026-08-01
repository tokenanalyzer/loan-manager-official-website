import type { Metadata } from "next";
import { COMPANY } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to a named advisor at Loan Manager. WhatsApp, telephone or email — with a stated response time for each.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  { k: "WhatsApp", t: "Message us", b: "Send a question, a document photo, or just describe your situation.", p: "Replies within 2 working hours", href: COMPANY.contact.whatsappHref },
  { k: "Telephone", t: COMPANY.contact.phone, b: "If you would rather talk it through, call us directly.", p: COMPANY.contact.hours, href: COMPANY.contact.phoneHref },
  { k: "Email", t: COMPANY.contact.email, b: "For detailed enquiries and document questions.", p: "Replied within one working day", href: `mailto:${COMPANY.contact.email}` },
];

export default function ContactPage() {
  const a = COMPANY.address;
  return (
    <>
      <PageHeader
        index="01"
        label="Contact"
        meta="Get in touch"
        title="Ask one question. You will get an answer, not a pitch."
        lede="Nobody will call you repeatedly. Your number is never passed to a lender without your consent."
        crumbs={[{ label: "Contact" }]}
      />

      <Section ground="canvas" className="defer-paint">
        <RevealGroup className="grid gap-5 md:grid-cols-3">
          {CHANNELS.map((c) => (
            <RevealItem key={c.k}>
              <a
                href={c.href}
                className="flex h-full flex-col rounded-lg border border-line bg-surface p-8 shadow-md
                  transition-[transform,box-shadow] duration-[320ms] ease-[cubic-bezier(0.2,0,0,1)]
                  hover:-translate-y-1.5 hover:shadow-lg"
              >
                <span className="font-mono text-mono-label uppercase text-blue-600">{c.k}</span>
                <span className="mt-4 block text-h3 break-words">{c.t}</span>
                <span className="mt-3 text-body text-slate-600">{c.b}</span>
                <span className="mt-auto pt-6 border-t border-line text-caption font-semibold text-verified">
                  {c.p}
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section ground="surface" index="02" label="Enquiry" meta="Four fields" title="Or write to us here." className="defer-paint">
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <Reveal><EnquiryForm /></Reveal>
          <div className="space-y-8">
            <Reveal>
              <StatedLimit title="What happens to this">
                Your enquiry goes directly to our operational system in the Mumbai
                region. This website stores nothing. It is not shared with any
                lending institution unless and until you ask us to prepare an
                application.
              </StatedLimit>
              <div className="rounded-lg border border-line bg-canvas p-7">
                <span className="font-mono text-mono-label uppercase text-slate-400">
                  Registered office
                </span>
                <address className="mt-4 not-italic text-body text-slate-600 leading-relaxed">
                  {COMPANY.legalName}<br />
                  {a.line1}<br />{a.line2}<br />
                  {a.line3}, {a.city} {a.pin}<br />
                  {a.state}, {a.country}
                </address>
                <p className="mt-6 border-t border-line pt-5 text-caption text-slate-600">
                  <span className="font-mono text-mono-label uppercase text-slate-400 block mb-2">
                    Grievances
                  </span>
                  {COMPANY.contact.grievanceEmail}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section ground="depth" index="03" label="Not yet" meta="The honest answer" title="If your file is not ready, we will tell you." className="defer-paint">
        <Reveal>
          <StatedLimit tone="dark" title="And if the answer is not yet" className="mt-12 measure">
            Sometimes the honest answer is to wait. We will tell you what stands
            in the way, what would change it, and roughly how long that takes —
            with nothing captured and no follow-up calls.
          </StatedLimit>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.learn} />

    </>
  );
}
