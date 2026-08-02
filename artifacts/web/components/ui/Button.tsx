import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "sm" | "md" | "lg";

/**
 * Focus is never removed, only styled. The ring uses an offset shadow rather
 * than outline so it follows the pill radius exactly.
 */
const base = [
  "group relative inline-flex items-center justify-center gap-2",
  "font-semibold rounded-md select-none whitespace-nowrap",
  "transition-[transform,box-shadow,background-color,border-color,color]",
  "duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
  "active:scale-[0.985] active:duration-75",
  "disabled:opacity-45 disabled:pointer-events-none",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
].join(" ");

const variants: Record<Variant, string> = {
  primary: cn(
    "grad-signal text-white",
    "shadow-[0_8px_22px_-10px_rgba(29,111,242,0.65)]",
    "hover:shadow-[0_14px_30px_-12px_rgba(29,111,242,0.8)] hover:-translate-y-px"
  ),
  secondary: cn(
    "bg-surface text-ink border border-line shadow-sm",
    "hover:border-ink/40 hover:-translate-y-px hover:shadow-md"
  ),
  ghost: "text-ink hover:bg-ink/[0.045]",
  onDark: cn(
    "border border-white/25 text-white",
    "hover:bg-white hover:text-abyss hover:border-white",
    "focus-visible:ring-offset-abyss"
  ),
};

const sizes: Record<Size, string> = {
  sm: "text-[0.875rem] leading-none px-4 py-3",
  md: "text-[0.9375rem] leading-none px-6 py-4",
  lg: "text-[1rem] leading-none px-7 py-[1.125rem]",
};

interface Props {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  arrow,
  ...rest
}: Props & Omit<ComponentProps<"button">, "children" | "ref">) {
  const cls = cn(base, variants[variant], sizes[size], className);

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="translate-x-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-[3px]"
        >
          →
        </span>
      )}
    </>
  );

  if (href) {
    const isTel = href.startsWith("tel:");
    const isExternal = href.startsWith("http");
    if (isTel || isExternal) {
      return (
        <a
          href={href}
          className={cls}
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {inner}
          {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}
