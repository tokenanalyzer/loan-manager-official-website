import { cn } from "@/lib/utils";

/**
 * STATED LIMIT — Trust Layer 1, as a designed component.
 *
 * Every claim carries its boundary at the same visual weight as the claim.
 * Amber-keyed, never red: red reads as rejection, and rejection is the
 * customer's core fear. Never below 14px. Never fine print.
 *
 * Required beside every claim and every calculated figure.
 */
export function StatedLimit({
  title = "What we do not decide",
  lead,
  children,
  tone = "light",
  className,
}: {
  title?: string;
  /**
   * One short declarative sentence, set larger. The detail follows beneath.
   * A 44-word block repeated nine times across the site is a wall; a lead line
   * lets the reader take the point in one glance and the qualification in two.
   */
  lead?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <aside
      className={cn(
        "rounded-lg border p-6 sm:p-7",
        dark
          ? "border-white/16 bg-white/[0.05]"
          : "border-line bg-linen",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="mt-0.5 size-[18px] shrink-0"
          fill="none"
          stroke={dark ? "var(--color-attention-on-dark)" : "var(--color-attention)"}
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 6.4v4.2M10 13.4v.2" />
        </svg>
        <div>
          <p
            className={cn(
              "font-mono text-mono-label uppercase mb-2",
              dark ? "text-attention-on-dark" : "text-attention"
            )}
          >
            {title}
          </p>
          {lead && (
            <p
              className={cn(
                "text-h3 mb-3",
                dark ? "text-white" : "text-ink"
              )}
            >
              {lead}
            </p>
          )}
          <p
            className={cn(
              "text-caption sm:text-body",
              lead
                ? dark
                  ? "text-white/65"
                  : "text-slate-600"
                : dark
                  ? "text-white/78"
                  : "text-ink"
            )}
          >
            {children}
          </p>
        </div>
      </div>
    </aside>
  );
}
