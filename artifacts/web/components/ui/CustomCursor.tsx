"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label[for]';
const TEXT_INPUT_SELECTOR = "input, textarea, [contenteditable]";

/**
 * A cinematic replacement for the system cursor: a small dot tracking the
 * pointer almost exactly, and a larger trailing orb that lags behind on a
 * softer spring — the gap between them is what reads as "expensive" motion
 * rather than a repositioned icon.
 *
 * Never mounts on a coarse (touch) pointer or under prefers-reduced-motion —
 * in both cases the system cursor (or no cursor, on touch) is already correct
 * and this component renders nothing. `cursor: none` is applied via a class
 * added to <html> only once this component has confirmed it is active, so a
 * script failure never leaves a visitor without any visible cursor at all.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [textMode, setTextMode] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotX = useSpring(x, { stiffness: 600, damping: 45, mass: 0.25 });
  const dotY = useSpring(y, { stiffness: 600, damping: 45, mass: 0.25 });
  // Tightened from the first pass (200/26/0.6) — still trails behind the dot
  // enough to read as depth, but settles fast enough to never feel laggy.
  const orbX = useSpring(x, { stiffness: 280, damping: 28, mass: 0.45 });
  const orbY = useSpring(y, { stiffness: 280, damping: 28, mass: 0.45 });

  const velocityX = useVelocity(orbX);
  const velocityY = useVelocity(orbY);
  const speed = useTransform([velocityX, velocityY], (v) => {
    const [vx, vy] = v as [number, number];
    return Math.min(Math.hypot(vx, vy), 1800);
  });
  const stretch = useSpring(useTransform(speed, [0, 1800], [1, 1.7]), {
    stiffness: 300,
    damping: 30,
  });
  const squeeze = useTransform(stretch, (s) => 2 - s);
  const angle = useTransform([velocityX, velocityY], (v) => {
    const [vx, vy] = v as [number, number];
    return Math.hypot(vx, vy) > 40 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0;
  });
  const orbScaleTarget = useMotionValue(1);
  const orbScale = useSpring(orbScaleTarget, { stiffness: 350, damping: 26 });
  useEffect(() => {
    orbScaleTarget.set(hovering ? 1.9 : pressed ? 0.75 : 1);
  }, [hovering, pressed, orbScaleTarget]);

  const hoveredRect = useRef<DOMRect | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || prefersReduced) return;

    // matchMedia only exists client-side, so this can never be known during
    // SSR or the first render — an effect setting state on mount is the only
    // way to activate the cursor without a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      const rect = hoveredRect.current;
      if (rect) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pull = 0.35;
        x.set(e.clientX + (cx - e.clientX) * pull);
        y.set(e.clientY + (cy - e.clientY) * pull);
      } else {
        x.set(e.clientX);
        y.set(e.clientY);
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null;
      hoveredRect.current = interactive ? interactive.getBoundingClientRect() : null;
      setHovering(!!interactive);
      setTextMode(!!target?.closest(TEXT_INPUT_SELECTOR));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeaveWindow = () => {
      x.set(-100);
      y.set(-100);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, [prefersReduced, x, y]);

  if (!active) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] size-2 -ml-1 -mt-1 rounded-full bg-white"
        style={{
          x: dotX,
          y: dotY,
          opacity: textMode ? 0 : 1,
          // The site has both light (canvas/surface/linen) and dark
          // (grad-depth/navy) sections. A flat white dot disappears entirely
          // over light backgrounds. `difference` inverts against whatever is
          // beneath it — black over light, white over dark — so it stays
          // visible everywhere without tracking each section's own colour.
          mixBlendMode: "difference",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] border border-white/70"
        style={{
          x: orbX,
          y: orbY,
          width: 34,
          height: 34,
          marginLeft: -17,
          marginTop: -17,
          scale: orbScale,
          rotate: angle,
          scaleX: stretch,
          scaleY: squeeze,
          opacity: textMode ? 0 : hovering ? 0.95 : 0.7,
          backgroundColor: hovering ? "rgba(29,111,242,0.18)" : "rgba(29,111,242,0.06)",
          borderColor: hovering ? "rgba(127,178,255,0.9)" : "rgba(255,255,255,0.6)",
          boxShadow: hovering
            ? "0 0 30px rgba(29,111,242,0.55), 0 0 10px rgba(127,178,255,0.45)"
            : "0 0 14px rgba(29,111,242,0.3)",
          transition: "background-color 220ms, box-shadow 220ms, border-color 220ms",
        }}
        // A faint, continuous liquid wobble — the orb is never a perfectly
        // static circle, the way a droplet of light never quite sits still.
        animate={{
          borderRadius: [
            "50%",
            "46% 54% 52% 48% / 54% 48% 50% 50%",
            "52% 48% 46% 54% / 48% 54% 52% 46%",
            "50%",
          ],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}
