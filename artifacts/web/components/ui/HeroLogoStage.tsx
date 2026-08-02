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
import { Reveal } from "@/components/ui/Reveal";

/**
 * The hero's centerpiece. The mark itself is placed via `fill` + object-contain
 * so no width/height pair ever has to approximate its intrinsic ratio — the
 * PNG is untouched, only its presentation is staged.
 *
 * This is an environment, not a badge: no shape ever fully encloses the mark.
 * Depth comes from several loosely-coupled layers moving at different rates —
 * aurora furthest back, particles mid-air, the mark itself nearest — the way
 * a real suspended object would part company with its background on tilt.
 *
 * Every motion explains one thing:
 *  - entrance:      the mark is arriving, not already there (site's Reveal)
 *  - breathing:     a very slow scale/lift — it has volume, not just an outline
 *  - drift:         a barely-there rotation — alive, never spinning
 *  - pointer depth: layers separate at different rates on tilt — a stack of
 *                    planes, not a sticker (desktop, fine pointer only)
 *  - light sweep:   an unconfined diagonal wash — the whole scene is glass,
 *                    not just a panel behind the mark
 *  - reflection:     a faded mirror directly beneath — it is resting on
 *                    something reflective, not floating in a void
 */
const PARTICLES = [
  { top: "8%", left: "14%", size: 5, blur: 0, dur: 8, delay: 0, depth: 22 },
  { top: "18%", left: "86%", size: 3, blur: 1, dur: 10, delay: 0.8, depth: 14 },
  { top: "70%", left: "8%", size: 3, blur: 1, dur: 9, delay: 1.6, depth: 14 },
  { top: "82%", left: "80%", size: 6, blur: 0, dur: 7.5, delay: 0.3, depth: 24 },
  { top: "46%", left: "96%", size: 2, blur: 1.5, dur: 6.5, delay: 1.1, depth: 8 },
  { top: "4%", left: "52%", size: 2, blur: 1.5, dur: 11, delay: 2, depth: 8 },
  { top: "94%", left: "48%", size: 3, blur: 0.5, dur: 8.5, delay: 0.5, depth: 16 },
] as const;

export function HeroLogoStage() {
  const reduce = useReducedMotion();
  const sweepRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 20 });

  // Layers separate at different rates — the depth cue itself.
  const auroraX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const auroraY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const particlesX = useTransform(springX, [-0.5, 0.5], [20, -20]);
  const particlesY = useTransform(springY, [-0.5, 0.5], [16, -16]);
  const markRotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const markRotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const markX = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const markY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const el = sweepRef.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -140, rotate: 24 });
      gsap.to(el, {
        xPercent: 140,
        duration: 3.2,
        ease: "power2.inOut",
        delay: 1.6,
        repeat: -1,
        repeatDelay: 5.2,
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
    <Reveal className="relative mx-auto aspect-square w-full max-w-[32rem]">
      <div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="absolute inset-0"
        style={{ perspective: 1400 }}
      >
        {/* aurora — furthest layer, no hard edge, breathes slowly */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-x-[14%] -inset-y-[10%] rounded-[46%] blur-3xl"
          style={{
            x: auroraX,
            y: auroraY,
            background:
              "radial-gradient(ellipse 60% 55% at 32% 28%, rgba(29,111,242,0.4) 0%, transparent 68%)",
          }}
          animate={reduce ? undefined : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.06, 1] }}
          transition={reduce ? undefined : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-x-[10%] -inset-y-[14%] rounded-[46%] blur-3xl"
          style={{
            x: auroraX,
            y: auroraY,
            background:
              "radial-gradient(ellipse 58% 52% at 70% 74%, rgba(27,46,159,0.46) 0%, transparent 66%)",
          }}
          animate={reduce ? undefined : { opacity: [0.7, 1, 0.7], scale: [1, 1.045, 1] }}
          transition={
            reduce ? undefined : { duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
          }
        />

        {/* glass — an unshaped hint of a refractive surface, never a panel */}
        <span aria-hidden className="hero-glass pointer-events-none absolute inset-[8%]" />

        {/* light sweep — unconfined, crosses the whole scene */}
        <span
          ref={sweepRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-[-10%] left-1/2 w-1/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
          style={{ filter: "blur(18px)" }}
        />

        {/* particles — mid-air, varying depth via size/blur */}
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
                  opacity: 0.25 + p.depth / 40,
                  filter: p.blur ? `blur(${p.blur}px)` : undefined,
                  "--pd-duration": `${p.dur}s`,
                  "--pd-delay": `${p.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </motion.div>

        {/* the mark and its reflection — one rigid unit, nearest layer */}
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
          animate={
            reduce
              ? undefined
              : { y: [0, -10, 0], scale: [1, 1.016, 1], rotateZ: [-1.1, 1.1, -1.1] }
          }
          transition={reduce ? undefined : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative w-[52%] aspect-[1076/1200] drop-shadow-[0_36px_80px_rgba(4,6,26,0.6)]">
            <Image
              src="/brand/logo.png"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 240px, 180px"
              className="object-contain"
            />
          </div>
          <div
            aria-hidden
            className="relative w-[52%] aspect-[1076/1200] opacity-[0.16]"
            style={{
              transform: "scaleY(-1)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 62%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 62%)",
            }}
          >
            <Image src="/brand/logo.png" alt="" fill className="object-contain" />
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}
