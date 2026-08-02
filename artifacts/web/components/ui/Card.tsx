import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
  interactive,
  accent,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  /** CSS variable name for the product indicator bar, e.g. "--color-p-home" */
  accent?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-xl bg-surface border border-line overflow-hidden",
        "shadow-[0_1px_2px_rgba(18,23,47,0.04),0_18px_40px_-24px_rgba(18,23,47,0.22)]",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
        "before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent before:opacity-70",
        interactive &&
          cn(
            "lift hover:border-blue-500/30 focus-within:-translate-y-1.5 focus-within:border-blue-500/40",
            "hover:shadow-[0_1px_2px_rgba(18,23,47,0.04),0_24px_48px_-20px_rgba(29,111,242,0.28)]",
            "focus-within:shadow-[0_1px_2px_rgba(18,23,47,0.04),0_24px_48px_-20px_rgba(29,111,242,0.28)]"
          ),
        className
      )}
    >
      {accent && (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 z-10"
          style={{ background: `var(${accent})` }}
        />
      )}
      {children}
    </div>
  );
}
