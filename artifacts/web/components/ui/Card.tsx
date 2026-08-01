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
        "relative rounded-lg bg-surface border border-line shadow-md overflow-hidden",
        interactive &&
          "lift hover:shadow-lg hover:border-blue-500/30 focus-within:-translate-y-1.5 focus-within:shadow-lg focus-within:border-blue-500/40",
        className
      )}
    >
      {accent && (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1"
          style={{ background: `var(${accent})` }}
        />
      )}
      {children}
    </div>
  );
}
