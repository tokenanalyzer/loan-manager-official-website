"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { gsap } from "gsap";
import { DUR, EASE } from "@/lib/motion";

/**
 * The hero's centerpiece. The mark itself is placed via `fill` + object-contain
 * so no width/height pair ever has to approximate its intrinsic ratio — the
 * PNG is untouched, only its presentation is staged.
 *
 * Every motion here explains one thing:
 *  - entrance:      the mark is arriving, not already there
 *  - float:         it has real weight, held rather than pinned flat
 *  - pointer tilt:  it has depth — a plane, not a sticker (desktop, fine pointer only)
 *  - light sweep:   the glass pedestal is a physical, reflective surface
 *  - particles:     ambient air around the mark, not decoration for its own sake
 */
const PARTICLES = [
  { top: "10%", left: "16%", size: 5, dur: 7.5, delay: 0 },
  { top: "20%", left: "84%", size: 4, dur: 6.5, delay: 0.7 },
  { top: "72%", left: "10%", size: 3, dur: 8, delay: 1.4 },
  { top: "80%", left: "78%", size: 5, dur: 7, delay: 0.3 },
  { top: "48%", left: "95%", size: 3, dur: 6, delay: 1.1 },
  { top: "6%", left: "50%", size: 3, dur: 9, delay: 1.8 },
] as const;

export function HeroLogoStage() {
  const reduce = useReducedMotion();
  const sweepRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);

  useEffect(() => {
    const el = sweepRef.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -160, rotate: 20 });
      gsap.to(el, {
        xPercent: 160,
        duration: 2.4,
        ease: "power2.inOut",
        delay: 1.3,
        repeat: -1,
        repeatDelay: 4.4,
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
    <motion.div
      ref={stageRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto aspect-square w-full max-w-[27rem]"
      style={{ perspective: 1200 }}
      initial={reduce ? false : { opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: DUR.deliberate * 1.5, ease: EASE.deliberate }}
    >
      {/* ambient bloom — breathes slowly behind everything */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full"
        style={{ boxShadow: "var(--shadow-glow)" }}
        animate={reduce ? undefined : { opacity: [0.65, 1, 0.65], scale: [1, 1.04, 1] }}
        transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* glass pedestal — the mark's physical resting surface */}
      <div
        aria-hidden
        className="glass pointer-events-none absolute inset-[10%] overflow-hidden rounded-full"
      >
        <span className="grain absolute inset-0 rounded-full" />
        <span
          ref={sweepRef}
          className="absolute inset-y-[-30%] left-1/2 w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={{ filter: "blur(12px)" }}
        />
      </div>

      {/* floating particles — ambient air, not confetti */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-blue-300/70"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={
            reduce ? undefined : { y: [0, -14, 0], opacity: [0.25, 0.85, 0.25] }
          }
          transition={
            reduce
              ? undefined
              : { duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }
          }
        />
      ))}

      {/* the mark — untouched, only its stage moves */}
      <motion.div
        className="absolute inset-0 grid place-items-center"
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={reduce ? undefined : { y: [0, -9, 0] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative w-[54%] aspect-[1076/1200] drop-shadow-[0_32px_70px_rgba(4,6,26,0.55)]">
          <Image
            src="/brand/logo.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 280px, (min-width: 768px) 240px, 180px"
            className="object-contain"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
