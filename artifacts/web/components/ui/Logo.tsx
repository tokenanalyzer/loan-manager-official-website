import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/content/company";

/**
 * The official Loan Manager mark, placed as supplied.
 * Never redrawn, traced, recoloured, or substituted. Never animated.
 */
/** Native mark is 1076×1200 — exact ratio, not the old 1.115 approximation. */
const MARK_RATIO = 1200 / 1076;

export function Logo({
  size = 38,
  tone = "dark",
  showTagline = true,
  className,
}: {
  size?: number;
  /** "dark" = light text, for dark grounds */
  tone?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-3 group", className)}
    >
      <Image
        src="/brand/logo.png"
        alt=""
        width={size}
        height={Math.round(size * MARK_RATIO)}
        priority
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(21,36,112,0.35)]"
        style={{ width: size, height: Math.round(size * MARK_RATIO) }}
      />
      <span className="leading-none">
        <span
          className={cn(
            "block font-extrabold tracking-[0.07em] text-[1.0625rem]",
            tone === "dark" ? "text-white" : "text-ink"
          )}
        >
          LOAN{" "}
          <span className={tone === "dark" ? "text-blue-300" : "text-blue-600"}>
            MANAGER
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 hidden sm:block font-mono text-[0.5rem] tracking-[0.19em] uppercase",
              tone === "dark" ? "text-white/50" : "text-slate-400"
            )}
          >
            {COMPANY.tagline}
          </span>
        )}
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}
