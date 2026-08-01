import { cn } from "@/lib/utils";
import { LedgerLine } from "./LedgerLine";
import { Reveal } from "./Reveal";

export function Shell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-[1320px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

type Ground = "canvas" | "surface" | "linen" | "depth" | "navy";

const grounds: Record<Ground, string> = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  linen: "bg-linen",
  depth: "grad-depth text-white",
  navy: "bg-navy-900 text-white",
};

/** Standard section wrapper. Keeps rhythm identical site-wide. */
export function Section({
  ground = "canvas",
  index,
  label,
  meta,
  title,
  lede,
  children,
  className,
  id,
}: {
  ground?: Ground;
  index?: string;
  label?: string;
  meta?: string;
  title?: string;
  lede?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const dark = ground === "depth" || ground === "navy";
  return (
    <section id={id} className={cn("section-y", grounds[ground], className)}>
      <Shell>
        {index && label && (
          <Reveal>
            <LedgerLine
              index={index}
              label={label}
              meta={meta}
              tone={dark ? "dark" : "light"}
            />
          </Reveal>
        )}
        {title && (
          <Reveal>
            <h2 className="mt-12 text-h1 max-w-[20ch]">{title}</h2>
          </Reveal>
        )}
        {lede && (
          <Reveal>
            <p
              className={cn(
                "mt-6 text-body-lg measure",
                dark ? "text-white/70" : "text-slate-600"
              )}
            >
              {lede}
            </p>
          </Reveal>
        )}
        {children}
      </Shell>
    </section>
  );
}
