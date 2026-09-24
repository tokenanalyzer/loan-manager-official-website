import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import {
  COMPANY,
  LEGAL_DOCS,
  PRODUCTS,
  LIMITS,
  IDENTITY,
  ATTRIBUTION,
} from "@/content/company";

const COLUMNS = [
  {
    heading: "Services",
    links: PRODUCTS.map((p) => ({ title: p.name, href: `/services/${p.slug}` })),
  },
  {
    heading: "Company",
    links: [
      { title: "About us", href: "/about" },
      { title: "Leadership", href: "/about/leadership" },
      { title: "How we are paid", href: "/about/how-we-are-paid" },
      { title: "What we do not do", href: "/about/what-we-do-not-do" },
      { title: "For lenders", href: "/partners" },
      { title: "Careers", href: "/about/careers" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { title: "How it works", href: "/process" },
      { title: "Documents required", href: "/process/documents" },
      { title: "Eligibility checker", href: "/tools/eligibility" },
      { title: "EMI estimator", href: "/tools/emi" },
      { title: "Technology & security", href: "/technology" },
      { title: "Insights", href: "/insights" },
    ],
  },
  { heading: "Legal", links: LEGAL_DOCS.map((d) => ({ title: d.title, href: d.href })) },
];

export function SiteFooter() {
  const { address: a, contact: c } = COMPANY;

  return (
    <footer className="grad-depth text-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-20 pb-12 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-[36ch] text-caption text-white/65">
              {ATTRIBUTION.full}
            </p>
            <p className="mt-4 font-mono text-mono-label uppercase text-white/40">
              {ATTRIBUTION.short}
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-mono text-mono-label uppercase text-white/40">
                {col.heading}
              </h2>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-caption text-white/72 hover:text-white transition-colors duration-200"
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Entity block — regulatory completeness, treated as content */}
        <div className="mt-16 grid gap-10 border-t border-white/14 pt-12 md:grid-cols-3">
          <div>
            <h2 className="font-mono text-mono-label uppercase text-white/40">
              Registered office
            </h2>
            <address className="mt-4 not-italic text-caption leading-relaxed text-white/72">
              {COMPANY.legalName}
              <br />
              {a.line1}
              <br />
              {a.line2}
              <br />
              {a.line3}, {a.city} {a.pin}
              <br />
              {a.state}, {a.country}
            </address>
          </div>
          <div>
            <h2 className="font-mono text-mono-label uppercase text-white/40">
              Grievance redressal
            </h2>
            <p className="mt-4 text-caption leading-relaxed text-white/72">
              <a
                href={`mailto:${c.grievanceEmail}`}
                className="hover:text-white transition-colors"
              >
                {c.grievanceEmail}
              </a>
              <br />
              Complaints are acknowledged and followed through to resolution,
              with the escalation path published in full.
            </p>
          </div>
          <div>
            <h2 className="font-mono text-mono-label uppercase text-white/40">
              Contact
            </h2>
            <p className="mt-4 text-caption leading-relaxed text-white/72">
              <a href={`mailto:${c.email}`} className="hover:text-white transition-colors">
                {c.email}
              </a>
              <br />
              <a href={c.phoneHref} className="tnum hover:text-white transition-colors">
                {c.phone}
              </a>
              <br />
              {c.hours}
            </p>
          </div>
        </div>

        {/* The full facilitation statement — never below 14px */}
        <p className="mt-12 max-w-[105ch] border-t border-white/14 pt-8 text-caption leading-relaxed text-white/50">
          {IDENTITY.what} {LIMITS.approval} {LIMITS.noCustomerFee}
        </p>

        <div className="mt-8 flex flex-wrap justify-between gap-4 text-[0.8125rem] text-white/40">
          <span>
            © {new Date().getFullYear()} {COMPANY.legalName}
          </span>
          <span>{COMPANY.promise}</span>
        </div>
      </div>
    </footer>
  );
}
