import type { Metadata } from "next";
import { RIGOUR } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "Technology & security",
  description:
    "The Loan Manager platform: customer app, employee tools and CRM. Access control, audit trails, consent management and data residency in the Mumbai region.",
  alternates: { canonical: "/technology" },
};

const SURFACES = [
  { n: "01", t: "Customer app", b: "Where every secure operation happens. Document upload, application status, notifications, consent management and account deletion.", who: "Customers" },
  { n: "02", t: "Employee app", b: "Field and branch staff work the same file the customer sees, with actions recorded against their identity.", who: "Staff" },
  { n: "03", t: "CRM dashboard", b: "The operational spine. Every enquiry, file, document and lender submission is tracked in one place.", who: "Operations" },
  { n: "04", t: "This website", b: "Information, tools and enquiry origination. It stores no customer data and holds no account system.", who: "Public" },
];

const SECURITY = [
  { t: "The website holds no personal data", b: "Enquiries are validated server-side and written directly to our operational database. There is no lead store on the marketing site and no customer login here." },
  { t: "Documents never touch this website", b: "PAN, Aadhaar, income proof and property papers are handled exclusively inside the app, behind authentication." },
  { t: "Access is scoped and recorded", b: "Staff see the files assigned to them. Every access to a customer document is written to an audit trail." },
  { t: "Consent is separable and revocable", b: "Marketing communication and data processing are consented to separately, never bundled, and can be withdrawn at any time from within the app." },
  { t: "Deletion is a real process", b: "Account deletion can be requested in-app. Records we are legally required to retain are kept only for the period that obligation requires — and we say which." },
  { t: "Data rests in India", b: "Application data and documents are stored in the Mumbai region (asia-south1)." },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Technology"
        meta="Platform & security"
        title="Built as a system, not a website."
        lede="Four connected surfaces share one design language and one source of truth. Nothing is lost between a phone call and a lender submission."
        crumbs={[{ label: "Technology" }]}
      />

      <Section ground="canvas" index="02" label="Surfaces" meta="Four products" title="One ecosystem, four surfaces." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {SURFACES.map((s) => (
            <RevealItem key={s.n}>
              <Card className="h-full p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-mono-label uppercase text-blue-600">{s.n}</span>
                  <span className="font-mono text-mono-label uppercase text-slate-400">{s.who}</span>
                </div>
                <h3 className="mt-5 text-h3">{s.t}</h3>
                <p className="mt-3 text-body text-slate-600">{s.b}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section
        ground="depth"
        index="03"
        label="Security"
        meta="How data is handled"
        title="What happens to your documents."
        lede="A facilitation company holds identity documents, income proof and property papers. These are the controls that apply to them." className="defer-paint"
      >
        <RevealGroup className="mt-14 grid gap-px sm:grid-cols-2 bg-white/12">
          {SECURITY.map((s) => (
            <RevealItem key={s.t} className="bg-navy-900 p-8">
              <h3 className="text-h3">{s.t}</h3>
              <p className="mt-3 text-body text-white/65">{s.b}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/legal/privacy-policy" variant="onDark" arrow>Read the Privacy Policy</Button>
            <Button href="/legal/data-deletion" variant="onDark">Data Deletion Policy</Button>
          </div>
        </Reveal>
      </Section>

      <Section ground="surface" index="04" label="Standards" meta="Operating discipline" title="The standards behind the platform." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {RIGOUR.map((r) => (
            <RevealItem key={r.label}>
              <Card className="h-full p-8">
                <span className="font-mono text-mono-label uppercase text-blue-600">{r.label}</span>
                <h3 className="mt-4 text-h3">{r.title}</h3>
                <p className="mt-3 text-body text-slate-600">{r.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <StatedLimit title="What this does not claim" className="mt-12 measure">
            These are our operating practices, described plainly. They are not
            a certification, an audit opinion, or an assurance against every
            possible failure. Where we hold formal certifications in future, we
            will name them and say who issued them.
          </StatedLimit>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.lender} />

    </>
  );
}
