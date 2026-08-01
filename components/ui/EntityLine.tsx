import { cn } from "@/lib/utils";
import { ATTRIBUTION, COMPANY } from "@/content/company";

/**
 * ENTITY LINE
 *
 * The single component through which Loan Manager states who owns and
 * operates it. Every surface that identifies the company uses this, so the
 * wording can never drift between the footer, the About page and the
 * legal documents.
 *
 * Loan Manager stays the primary customer-facing brand; the legal entity is
 * presented professionally alongside it rather than competing with it.
 */
export function EntityLine({
  variant = "full",
  tone = "light",
  className,
}: {
  /** full — a sentence. short — "Powered by". mark — the footer sign-off. */
  variant?: "full" | "short" | "mark";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  if (variant === "mark") {
    return (
      <p
        className={cn(
          "font-mono text-mono-label uppercase",
          dark ? "text-white/45" : "text-slate-400",
          className
        )}
      >
        {ATTRIBUTION.short}
      </p>
    );
  }

  if (variant === "short") {
    return (
      <p
        className={cn(
          "text-caption",
          dark ? "text-white/60" : "text-slate-600",
          className
        )}
      >
        {ATTRIBUTION.short}
      </p>
    );
  }

  return (
    <p
      className={cn(
        "text-caption",
        dark ? "text-white/65" : "text-slate-600",
        className
      )}
    >
      <span className={dark ? "text-white/90" : "text-ink"}>
        {COMPANY.brand}
      </span>{" "}
      is a loan facilitation platform {ATTRIBUTION.inline}.
    </p>
  );
}

/**
 * Expanded entity panel — used on About, Company Information and Contact,
 * where the relationship between brand and entity should be explicit rather
 * than incidental.
 */
export function EntityPanel({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const a = COMPANY.address;

  return (
    <div
      className={cn(
        "rounded-lg border p-7 sm:p-8",
        dark ? "border-white/16 bg-white/[0.04]" : "border-line bg-linen",
        className
      )}
    >
      <p
        className={cn(
          "font-mono text-mono-label uppercase",
          dark ? "text-white/45" : "text-slate-400"
        )}
      >
        Ownership &amp; legal entity
      </p>

      <p
        className={cn(
          "mt-4 text-body-lg",
          dark ? "text-white/85" : "text-ink"
        )}
      >
        {ATTRIBUTION.full}
      </p>

      <dl
        className={cn(
          "mt-7 grid gap-5 border-t pt-6 sm:grid-cols-2",
          dark ? "border-white/14" : "border-line"
        )}
      >
        <div>
          <dt
            className={cn(
              "font-mono text-mono-label uppercase",
              dark ? "text-white/45" : "text-slate-400"
            )}
          >
            Customer-facing brand
          </dt>
          <dd
            className={cn(
              "mt-1.5 text-caption",
              dark ? "text-white/80" : "text-ink"
            )}
          >
            {COMPANY.brand}
          </dd>
        </div>
        <div>
          <dt
            className={cn(
              "font-mono text-mono-label uppercase",
              dark ? "text-white/45" : "text-slate-400"
            )}
          >
            Legal entity
          </dt>
          <dd
            className={cn(
              "mt-1.5 text-caption",
              dark ? "text-white/80" : "text-ink"
            )}
          >
            {COMPANY.legalName}
          </dd>
        </div>
        <div>
          <dt
            className={cn(
              "font-mono text-mono-label uppercase",
              dark ? "text-white/45" : "text-slate-400"
            )}
          >
            Registered office
          </dt>
          <dd
            className={cn(
              "mt-1.5 text-caption leading-relaxed",
              dark ? "text-white/80" : "text-ink"
            )}
          >
            {a.line1}, {a.line2}
            <br />
            {a.line3}, {a.city} {a.pin}
            <br />
            {a.state}, {a.country}
          </dd>
        </div>
        <div>
          <dt
            className={cn(
              "font-mono text-mono-label uppercase",
              dark ? "text-white/45" : "text-slate-400"
            )}
          >
            Nature of business
          </dt>
          <dd
            className={cn(
              "mt-1.5 text-caption",
              dark ? "text-white/80" : "text-ink"
            )}
          >
            {COMPANY.model}
          </dd>
        </div>
      </dl>
    </div>
  );
}
