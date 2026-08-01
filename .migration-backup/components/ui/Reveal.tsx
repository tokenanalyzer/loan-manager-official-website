"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode, ElementType } from "react";
import { DUR, EASE } from "@/lib/motion";

/**
 * MOTION DISCIPLINE
 *
 * Every animation must answer: "what did that explain?"
 *
 * The rule we hold to: a section arrives as ONE gesture, not as a queue of
 * individually fading elements. A head (index + title + lede) is one thought,
 * so it moves as one object. Only genuinely parallel content — a grid of
 * cards, a list of stages — earns a stagger, and then only once.
 *
 * Distance is deliberately short (18px, not 40px). Long travel reads as a
 * web page performing; short travel reads as material settling.
 */

const ENTER: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.deliberate, ease: EASE.deliberate },
  },
};

const ENTER_STILL: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

/** Children arrive in sequence — 64ms apart. Fires once. */
const GROUP: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.064, delayChildren: 0.04 } },
};

const VIEW = { once: true, amount: 0.2, margin: "0px 0px -8% 0px" } as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyMotionComponent = React.ComponentType<any>;

/**
 * Module-level cache for motion-wrapped element types.
 * motion.create() must be called outside render; caching here ensures each
 * ElementType is only wrapped once and the same component reference is returned
 * on every call — no state-reset side-effects.
 */
const motionCache = new Map<ElementType, AnyMotionComponent>();
function getM(as: ElementType): AnyMotionComponent {
  if (!motionCache.has(as)) {
    motionCache.set(as, motion.create(as) as AnyMotionComponent);
  }
  return motionCache.get(as)!;
}

/**
 * One gesture. Wrap a whole section head in this — never each line separately.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
}) {
  const still = useReducedMotion();
  const M = getM(as);
  return (
    <M
      className={className}
      variants={still ? ENTER_STILL : ENTER}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </M>
  );
}

/**
 * Sequenced arrival for genuinely parallel content only — a card grid, a
 * list of stages. What it explains: these are peers, and there are several.
 */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const still = useReducedMotion();
  const M = getM(as);
  return (
    <M
      className={className}
      variants={GROUP}
      initial={still ? "show" : "hidden"}
      whileInView="show"
      viewport={VIEW}
    >
      {children}
    </M>
  );
}

/** Child of RevealGroup. Never used alone. */
export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const still = useReducedMotion();
  const M = getM(as);
  return (
    <M className={className} variants={still ? ENTER_STILL : ENTER}>
      {children}
    </M>
  );
}
