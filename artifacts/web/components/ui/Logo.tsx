"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/content/company";

/**
 * The official Loan Manager mark, placed as supplied.
 * Never redrawn, traced, recoloured, or substituted — the mark's own pixels
 * never move. `animated` (navbar only) choreographs the environment around
 * it instead: a one-time light entrance and a hover energy state.
 */
/** Native mark is 1076×1200 — exact ratio, not the old 1.115 approximation. */
const MARK_RATIO = 1200 / 1076;

const HOVER_PARTICLES = [
  { top: "-8%", left: "10%", size: 3, dur: 3.2, delay: 0 },
  { top: "66%", left: "-10%", size: 2, dur: 3.8, delay: 0.4 },
  { top: "-10%", left: "74%", size: 2, dur: 3.4, delay: 0.9 },
  { top: "80%", left: "84%", size: 3, dur: 4, delay: 0.2 },
] as const;

const wordContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.022, delayChildren: 0.15 } },
};
const letterVariant: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.2, 0, 0, 1] } },
};

function AnimatedLetters({ text, variants }: { text: string; variants: Variants }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <motion.span key={i} variants={variants} className="inline-block">
          {ch}
        </motion.span>
      ))}
    </>
  );
}

export function Logo({
  size = 38,
  tone = "dark",
  showTagline = true,
  animated = false,
  className,
}: {
  size?: number;
  /** "dark" = light text, for dark grounds */
  tone?: "dark" | "light";
  showTagline?: boolean;
  /** Navbar-only entrance + hover energy. Never set this on the footer mark. */
  animated?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const height = Math.round(size * MARK_RATIO);
  const onHome = pathname === "/";

  return (
    <Link
      href="/"
      // On "/" itself, Next.js treats a Link to "/" as a no-op (same URL) —
      // a scrolled visitor clicking the logo saw nothing happen. Scroll to
      // the hero ourselves in that one case.
      onClick={
        onHome
          ? (e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            }
          : undefined
      }
      className={cn("flex items-center gap-3 group", className)}
    >
      {animated ? (
        <span className="relative inline-flex shrink-0">
          {/* one-time entrance: a bloom of light the mark arrives in */}
          <motion.span
            aria-hidden
            className="brand-bloom pointer-events-none absolute -inset-3 rounded-2xl blur-md"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            animate={reduce ? { opacity: 0 } : { opacity: [0, 0.42, 0], scale: [0.8, 1.12, 1] }}
            transition={reduce ? { duration: 0 } : { duration: 1.05, ease: "easeOut", times: [0, 0.4, 1] }}
          />
          {/* one-time entrance: blue energy travelling once around the mark —
              a soft rise and fall, never a hard-edged flash of full brightness */}
          <motion.span
            aria-hidden
            className="brand-ring pointer-events-none absolute -inset-2 rounded-2xl blur-[2.5px]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
            animate={reduce ? { opacity: 0 } : { opacity: [0, 0.7, 0.5, 0], rotate: 230 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 1.05, ease: "easeInOut", times: [0, 0.3, 0.55, 1] }
            }
          />
          {/* hover: ambient energy glow */}
          <span
            aria-hidden
            className="brand-hover-glow pointer-events-none absolute -inset-2 rounded-2xl opacity-0 blur-md
              transition-opacity duration-300 group-hover:opacity-100"
          />
          <Image
            src="/brand/logo.png"
            alt=""
            width={size}
            height={height}
            priority
            className="relative shrink-0 rounded-lg drop-shadow-[0_4px_14px_rgba(21,36,112,0.35)]"
            style={{ width: size, height }}
          />
          {/* hover: a glass highlight sweeping across the mark */}
          <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
            <span
              className="brand-sweep absolute inset-y-[-60%] -left-1/2 w-1/3 -rotate-12 opacity-0
                transition-[transform,opacity] duration-700 ease-out
                group-hover:translate-x-[320%] group-hover:opacity-100"
            />
          </span>
          {/* idle: the same highlight, drawn once every few seconds on its own —
              barely there, just enough that the mark never reads as inert.
              Always mounted (never conditionally rendered on `reduce`) so the
              server and client trees stay identical — only the animation
              itself is switched off, which is hydration-safe. */}
          <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
            <motion.span
              className="brand-sweep absolute inset-y-[-60%] -left-1/2 w-1/4 -rotate-12"
              style={{ opacity: reduce ? 0 : 0.55 }}
              initial={{ x: "0%" }}
              animate={reduce ? { x: "0%" } : { x: "340%" }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 1.3,
                      ease: [0.3, 0, 0.2, 1],
                      delay: 3,
                      repeat: Infinity,
                      repeatDelay: 8.5,
                    }
              }
            />
          </span>
          {/* hover: tiny particles appearing around the mark */}
          {HOVER_PARTICLES.map((p, i) => (
            <span
              key={i}
              aria-hidden
              className="particle-drift pointer-events-none absolute rounded-full bg-blue-300 opacity-0
                transition-opacity duration-300 group-hover:opacity-80"
              style={
                {
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  "--pd-duration": `${p.dur}s`,
                  "--pd-delay": `${p.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      ) : (
        <Image
          src="/brand/logo.png"
          alt=""
          width={size}
          height={height}
          priority
          className="shrink-0 drop-shadow-[0_4px_14px_rgba(21,36,112,0.35)]"
          style={{ width: size, height }}
        />
      )}

      <span className="leading-none">
        {animated ? (
          <motion.span
            variants={wordContainer}
            initial={reduce ? "visible" : "hidden"}
            animate="visible"
            className={cn(
              "block font-extrabold tracking-[0.085em] text-[1.0625rem]",
              tone === "dark" ? "text-white" : "text-ink"
            )}
          >
            <AnimatedLetters text="LOAN" variants={letterVariant} />{" "}
            <span className={tone === "dark" ? "text-blue-300" : "text-blue-600"}>
              <AnimatedLetters text="MANAGER" variants={letterVariant} />
            </span>
          </motion.span>
        ) : (
          <span
            className={cn(
              "block font-extrabold tracking-[0.085em] text-[1.0625rem]",
              tone === "dark" ? "text-white" : "text-ink"
            )}
          >
            LOAN{" "}
            <span className={tone === "dark" ? "text-blue-300" : "text-blue-600"}>
              MANAGER
            </span>
          </span>
        )}
        {showTagline && animated ? (
          <motion.span
            className={cn(
              "mt-1 hidden sm:block font-mono text-[0.5rem] tracking-[0.19em] uppercase",
              tone === "dark" ? "text-white/50" : "text-slate-400"
            )}
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.3, ease: "easeOut" }}
          >
            {COMPANY.tagline}
          </motion.span>
        ) : (
          showTagline && (
            <span
              className={cn(
                "mt-1 hidden sm:block font-mono text-[0.5rem] tracking-[0.19em] uppercase",
                tone === "dark" ? "text-white/50" : "text-slate-400"
              )}
            >
              {COMPANY.tagline}
            </span>
          )
        )}
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}
