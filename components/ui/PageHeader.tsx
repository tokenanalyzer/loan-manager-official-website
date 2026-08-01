import { LedgerLine } from "./LedgerLine";
import { Reveal } from "./Reveal";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * PAGE HEADER — the opening move on every interior page.
 * Consistent across the entire site so no page feels detached from the rest.
 */
export function PageHeader({
  index,
  label,
  meta,
  title,
  lede,
  crumbs,
  children,
}: {
  index: string;
  label: string;
  meta?: string;
  title: string;
  lede?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <header className="relative grad-depth text-white overflow-hidden">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 88px)",
        }}
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 pt-32 pb-20 md:pt-44 md:pb-28">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <Reveal>
          <LedgerLine
            index={index}
            label={label}
            meta={meta}
            tone="dark"
            className="mt-8"
          />
        </Reveal>
        <Reveal>
          <h1 className="mt-10 text-display max-w-[18ch]">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal>
            <p className="mt-7 text-body-lg text-white/72 measure">{lede}</p>
          </Reveal>
        )}
        {children && <Reveal>{children}</Reveal>}
      </div>
    </header>
  );
}
