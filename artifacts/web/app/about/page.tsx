import type { Metadata } from "next";
import { COMPANY, IDENTITY, DECLARATIONS, VALUES } from "@/content/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageClose, CLOSE } from "@/components/ui/PageClose";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Loan Manager is a professional loan facilitation company operated by Rectangle Consultancy and Services Pvt. Ltd. Not a bank. Not an NBFC. We do not lend.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const a = COMPANY.address;
  return (
    <>
      <PageHeader
        index="01"
        label="About"
        meta="Who we are"
        title="A facilitation company, and nothing more than that."
        lede={IDENTITY.does}
        crumbs={[{ label: "About" }]}
      />

      <Section ground="canvas" index="02" label="Declaration" meta="Stated first" title="We state our limits before our services." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
          {DECLARATIONS.map((d) => (
            <RevealItem key={d.title}>
              <Card className="h-full p-8">
                <span aria-hidden className="block h-1 w-11 rounded-full grad-signal" />
                <h3 className="mt-6 text-h2">{d.title}</h3>
                <p className="mt-3 text-body text-slate-600">{d.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <p className="mt-12 text-body-lg text-slate-600 measure">{IDENTITY.what}</p>
        </Reveal>
      </Section>

      <Section ground="surface" index="03" label="Values" meta="How we operate" title="Four commitments, stated as behaviour." className="defer-paint">
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {VALUES.map((v, i) => (
            <RevealItem key={v.name}>
              <Card className="h-full p-8 md:p-10">
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-md grad-signal font-mono text-[0.75rem] font-bold text-white"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-h2">{v.name}</h3>
                <p className="mt-3 text-body text-slate-600">{v.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section ground="depth" index="04" label="Entity" meta="On the record" title="The company behind the brand." className="defer-paint">
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <Reveal>
            <div>
              <span className="font-mono text-mono-label uppercase text-white/40">Legal entity</span>
              <p className="mt-4 text-body text-white/80">{COMPANY.legalName}</p>
              <p className="mt-2 text-caption text-white/55">{COMPANY.model}</p>
            </div>
            <div>
              <span className="font-mono text-mono-label uppercase text-white/40">Registered office</span>
              <address className="mt-4 not-italic text-body text-white/80 leading-relaxed">
                {a.line1}<br />{a.line2}<br />{a.line3}, {a.city} {a.pin}<br />{a.state}, {a.country}
              </address>
            </div>
            <div>
              <span className="font-mono text-mono-label uppercase text-white/40">Grievance officer</span>
              <p className="mt-4 text-body text-white/80">{COMPANY.contact.grievanceOfficer.name}</p>
              <p className="mt-2 text-caption text-white/55 break-words">
                {COMPANY.contact.grievanceOfficer.email} · {COMPANY.contact.grievanceOfficer.phone}
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/about/leadership" variant="onDark" arrow>Leadership</Button>
            <Button href="/about/how-we-are-paid" variant="onDark">How we are paid</Button>
            <Button href="/about/what-we-do-not-do" variant="onDark">What we do not do</Button>
          </div>
        </Reveal>
      </Section>
      <PageClose {...CLOSE.company} />

    </>
  );
}
