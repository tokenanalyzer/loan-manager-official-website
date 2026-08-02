"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { gsap } from "gsap";
import { Reveal } from "@/components/ui/Reveal";
import { emitBrandEnergy } from "@/lib/brandEnergyBus";

/**
 * The hero's centerpiece — a scene, not a badge. No shape ever fully
 * encloses the mark. Depth comes from four tiers moving at different rates
 * on pointer tilt (roughly 2/4/6/8% of the stage), the way a real suspended
 * object separates from its background — nearest moves most, furthest
 * barely at all. The reflection is its own read: dampened and offset, the
 * way a mirror image lags a fraction behind the object making it.
 *
 * Every motion explains one thing. None of it spins — floating, breathing
 * and tilting read as alive; rotation reads as decoration.
 */
const PARTICLES = [
  { top: "8%", left: "14%", size: 5, blur: 0, dur: 8, delay: 0 },
  { top: "18%", left: "86%", size: 3, blur: 1, dur: 10, delay: 0.8 },
  { top: "70%", left: "8%", size: 3, blur: 1, dur: 9, delay: 1.6 },
  { top: "82%", left: "80%", size: 6, blur: 0, dur: 7.5, delay: 0.3 },
  { top: "46%", left: "96%", size: 2, blur: 1.5, dur: 6.5, delay: 1.1 },
  { top: "4%", left: "52%", size: 2, blur: 1.5, dur: 11, delay: 2 },
  { top: "94%", left: "48%", size: 3, blur: 0.5, dur: 8.5, delay: 0.5 },
] as const;

/**
 * Hover energy — approximating the position of the two check marks inside
 * the artwork (lower-right quadrant of the mark). Two divergent, gently
 * curved exits: one drifts down-left, one down-right, reading as "sent
 * onward" toward the team below, never a straight mechanical line.
 */
const CHARGE_MS = 2000;
const LAUNCH_MS = 1650;
const CHECK_ORIGINS: { top: string; left: string; dx: number[]; dy: number[] }[] = [
  { top: "54%", left: "55%", dx: [0, -16, -44], dy: [0, 44, 118] },
  { top: "63%", left: "65%", dx: [0, 20, 50], dy: [0, 48, 124] },
];

function EnergyCheck({
  origin,
  phase,
}: {
  origin: (typeof CHECK_ORIGINS)[number];
  phase: "charging" | "launching";
}) {
  const launching = phase === "launching";
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute"
      style={{ top: origin.top, left: origin.left }}
    >
      {/* trailing echo — a half-step behind, softer, selling the light trail */}
      {launching && (
        <motion.span
          className="absolute -inset-2 rounded-full bg-blue-300/40 blur-[6px]"
          initial={{ x: 0, y: 0, opacity: 0.5, scale: 0.9 }}
          animate={{ x: origin.dx, y: origin.dy, opacity: [0.45, 0.3, 0], scale: [0.9, 0.7, 0.3] }}
          transition={{ duration: LAUNCH_MS / 1000, ease: [0.3, 0, 0.2, 1], delay: 0.07 }}
        />
      )}
      <motion.span
        className="relative block size-4 rounded-full"
        style={{ filter: "drop-shadow(0 0 6px rgba(122,158,255,0.9)) drop-shadow(0 0 14px rgba(29,111,242,0.6))" }}
        initial={{ opacity: 0, scale: 0.6, x: 0, y: 0 }}
        animate={
          launching
            ? { opacity: [0.95, 0.9, 0], scale: [1, 0.8, 0.35], x: origin.dx, y: origin.dy }
            : { opacity: [0.12, 0.85], scale: [0.6, 1] }
        }
        transition={
          launching
            ? { duration: LAUNCH_MS / 1000, ease: [0.3, 0, 0.2, 1] }
            : { duration: CHARGE_MS / 1000, ease: "easeInOut" }
        }
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-full">
          <path
            d="M5 13l4 4L19 7"
            stroke="rgb(191,216,255)"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </span>
  );
}

export function HeroLogoStage() {
  const reduce = useReducedMotion();
  const sweepRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const filterId = useId();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 70, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 70, damping: 20 });

  // Four depth tiers — roughly 2 / 4 / 6 / 8% of the stage per edge-to-edge sweep.
  const fogX = useTransform(springX, [-0.5, 0.5], [8, -8]);
  const fogY = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const glowX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const glowY = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const particlesX = useTransform(springX, [-0.5, 0.5], [24, -24]);
  const particlesY = useTransform(springY, [-0.5, 0.5], [18, -18]);
  const markRotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const markRotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const markX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const markY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  // The reflection lags: same direction, damped amplitude — it is following, not leading.
  const reflectionX = useTransform(springX, [-0.5, 0.5], [-9, 9]);
  const reflectionY = useTransform(springY, [-0.5, 0.5], [4, -4]);

  const [energyPhase, setEnergyPhase] = useState<"idle" | "charging" | "launching">("idle");
  const chargeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const launchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (chargeTimer.current) clearTimeout(chargeTimer.current);
      if (launchTimer.current) clearTimeout(launchTimer.current);
    },
    []
  );

  const onMarkEnter = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    setEnergyPhase("charging");
    chargeTimer.current = setTimeout(() => {
      setEnergyPhase("launching");
      emitBrandEnergy();
      launchTimer.current = setTimeout(() => setEnergyPhase("idle"), LAUNCH_MS);
    }, CHARGE_MS);
  };
  const onMarkLeave = () => {
    if (chargeTimer.current) {
      clearTimeout(chargeTimer.current);
      chargeTimer.current = null;
    }
    setEnergyPhase((p) => (p === "charging" ? "idle" : p));
  };

  useEffect(() => {
    const el = sweepRef.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -140, rotate: 24 });
      gsap.to(el, {
        xPercent: 140,
        duration: 3.6,
        ease: "power2.inOut",
        delay: 1.8,
        repeat: -1,
        repeatDelay: 6,
      });
    });
    return () => ctx.revert();
  }, [reduce]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <Reveal className="relative mx-auto aspect-square w-full max-w-[34rem]">
      {/* Static, cheap lens-distortion for the glass tier only — never touches the mark itself. */}
      <svg aria-hidden className="absolute size-0" focusable="false">
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves={2} seed={7} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={5} />
        </filter>
      </svg>

      <div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="absolute inset-0"
        style={{ perspective: 1400 }}
      >
        {/* tier 1 · depth fog — furthest, barely-there, drifts slowest */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-[20%] rounded-[50%] blur-3xl"
          style={{
            x: fogX,
            y: fogY,
            background:
              "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(122,158,255,0.14) 0%, transparent 70%)",
          }}
          animate={reduce ? undefined : { opacity: [0.5, 0.85, 0.5] }}
          transition={reduce ? undefined : { duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* cinematic vignette — pulls the eye back to the mark, never noticeable on its own */}
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-[8%] rounded-[50%]"
          style={{
            background:
              "radial-gradient(ellipse 62% 60% at 50% 48%, transparent 55%, rgba(2,4,16,0.22) 100%)",
          }}
        />

        {/* tier 2 · aurora + light rays + glass — the volumetric core */}
        <motion.div className="pointer-events-none absolute inset-0" style={{ x: glowX, y: glowY }}>
          <motion.span
            aria-hidden
            className="absolute -inset-x-[14%] -inset-y-[10%] rounded-[46%] blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 30% 26%, rgba(29,111,242,0.4) 0%, transparent 68%)",
            }}
            animate={
              reduce
                ? undefined
                : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.06, 1], x: [0, 10, 0], y: [0, -8, 0] }
            }
            transition={reduce ? undefined : { duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute -inset-x-[10%] -inset-y-[14%] rounded-[46%] blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 58% 52% at 72% 76%, rgba(27,46,159,0.46) 0%, transparent 66%)",
            }}
            animate={
              reduce
                ? undefined
                : { opacity: [0.7, 1, 0.7], scale: [1, 1.045, 1], x: [0, -8, 0], y: [0, 9, 0] }
            }
            transition={
              reduce ? undefined : { duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
            }
          />

          {/* light rays — two soft diagonal shafts, near-static */}
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[140%] w-[10%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-white/[0.05] to-transparent blur-2xl"
            style={{ rotate: -22 }}
            animate={reduce ? undefined : { opacity: [0.4, 0.8, 0.4] }}
            transition={reduce ? undefined : { duration: 13, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[140%] w-[7%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-blue-300/[0.06] to-transparent blur-2xl"
            style={{ rotate: 18 }}
            animate={reduce ? undefined : { opacity: [0.7, 0.35, 0.7] }}
            transition={
              reduce ? undefined : { duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }
            }
          />

          {/* glass — organic, near-invisible refractive hint, never a panel */}
          <span
            aria-hidden
            className="hero-glass absolute inset-[10%] overflow-hidden"
            style={{ filter: reduce ? undefined : `url(#${filterId})` }}
          >
            <span className="grain absolute inset-0" />
            <span
              ref={sweepRef}
              className="absolute inset-y-[-30%] left-1/2 w-1/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
              style={{ filter: "blur(16px)" }}
            />
          </span>
        </motion.div>

        {/* tier 3 · particles — mid-air */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ x: particlesX, y: particlesY }}
        >
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="particle-drift absolute rounded-full bg-blue-300"
              style={
                {
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  opacity: 0.35 + i * 0.05,
                  filter: p.blur ? `blur(${p.blur}px)` : undefined,
                  "--pd-duration": `${p.dur}s`,
                  "--pd-delay": `${p.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </motion.div>

        {/* tier 4 · the mark and its reflection — nearest, moves most */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={
            reduce
              ? undefined
              : {
                  rotateX: markRotateX,
                  rotateY: markRotateY,
                  x: markX,
                  y: markY,
                  transformStyle: "preserve-3d",
                }
          }
          animate={reduce ? undefined : { y: [0, -11, 0], scale: [1, 1.017, 1] }}
          transition={
            reduce
              ? undefined
              : {
                  // Deliberately desynced periods (10s / 12.4s) — two loops that
                  // never repeat in perfect lockstep read as alive; identical
                  // periods read as a mechanical, robotic pulse.
                  y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 12.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
                }
          }
        >
          <div
            onPointerEnter={onMarkEnter}
            onPointerLeave={onMarkLeave}
            className="relative w-[52%] aspect-[1076/1200] drop-shadow-[0_36px_80px_rgba(4,6,26,0.6)]"
          >
            {/* premium rim glow — hugs the mark itself, distinct from the ambient aurora,
                the one thing that makes it read as a lit object rather than a flat cutout */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute -inset-[14%] rounded-[32%] blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse 60% 58% at 50% 48%, rgba(122,158,255,0.32) 0%, transparent 72%)",
              }}
              animate={reduce ? undefined : { opacity: [0.55, 0.95, 0.55] }}
              transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <Image
              src="/brand/logo.png"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 240px, 180px"
              className="relative object-contain"
            />
            <AnimatePresence>
              {energyPhase !== "idle" &&
                CHECK_ORIGINS.map((origin, i) => (
                  <EnergyCheck key={i} origin={origin} phase={energyPhase} />
                ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* reflection — its own layer, dampened and offset from the mark above it */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          style={reduce ? undefined : { x: reflectionX, y: reflectionY }}
        >
          <div className="w-[52%] aspect-[1076/1200]" />
          <div
            className="relative w-[52%] aspect-[1076/1200] opacity-[0.12]"
            style={{
              transform: "scaleY(-1)",
              filter: "blur(1.5px)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 58%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 58%)",
            }}
          >
            <Image src="/brand/logo.png" alt="" fill className="object-contain" />
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}
