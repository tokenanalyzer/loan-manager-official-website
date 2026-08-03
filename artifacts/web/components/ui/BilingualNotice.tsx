import { cn } from "@/lib/utils";

/**
 * BILINGUAL NOTICE
 *
 * Legal and compliance statements on Hindi pages are never translated alone
 * — the Hindi rendering sits above, and the English original stays visible
 * beneath, so nothing is lost or reinterpreted in translation.
 */
export function BilingualNotice({
  hi,
  en,
  tone = "light",
  className,
}: {
  hi: string;
  en: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <aside
      className={cn(
        "rounded-lg p-6 sm:p-7",
        dark ? "glass" : "border border-line bg-linen",
        className
      )}
    >
      <p className={cn("text-h3", dark ? "text-white" : "text-ink")} lang="hi">
        {hi}
      </p>
      <p className={cn("mt-3 text-caption sm:text-body", dark ? "text-white/60" : "text-slate-500")} lang="en">
        {en}
      </p>
    </aside>
  );
}
