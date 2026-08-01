import { cn } from "@/lib/utils";

/**
 * THE LEDGER LINE — the site's structural spine.
 *
 * A hairline carrying a monospace index at the head of every major section.
 * Borrowed from ledger and document design, not web fashion: it makes the
 * whole site read as one continuous, numbered, auditable document.
 */
export function LedgerLine({
  index,
  label,
  meta,
  tone = "light",
  className,
}: {
  index: string;
  label: string;
  meta?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex items-center gap-5", className)}>
      <span
        className={cn(
          "font-mono text-mono-label uppercase shrink-0",
          dark ? "text-blue-300" : "text-blue-600"
        )}
      >
        {index} / {label}
      </span>
      <span
        aria-hidden
        className={cn("h-px flex-1", dark ? "bg-white/14" : "bg-line")}
      />
      {meta && (
        <span
          className={cn(
            "font-mono text-mono-label uppercase shrink-0 hidden sm:block",
            dark ? "text-white/40" : "text-slate-400"
          )}
        >
          {meta}
        </span>
      )}
    </div>
  );
}
