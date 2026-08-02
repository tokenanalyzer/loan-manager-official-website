import type { Transition, Variants } from "framer-motion";

/**
 * Motion tokens. Every animation must answer: "what did that explain?"
 * If it cannot, it is cut.
 */
export const DUR = {
  instant: 0.12,
  quick: 0.2,
  standard: 0.32,
  deliberate: 0.52,
} as const;

export const EASE = {
  quick: [0.2, 0, 0, 1],
  deliberate: [0.16, 1, 0.3, 1],
} as const;

export const SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
};

/** Section entrance. Fires once — never replays on scroll-back. */
export const enter: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.deliberate, ease: EASE.deliberate },
  },
};

/** Stagger container. 60–80ms between children. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export const VIEWPORT = { once: true, amount: 0.15 } as const;
