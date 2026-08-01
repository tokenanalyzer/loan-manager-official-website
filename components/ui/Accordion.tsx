"use client";

import { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Height spring on open. What it explains: this content belongs to the
 * heading above it and was always there.
 */
export function Accordion({
  items,
  tone = "light",
}: {
  items: { q: string; a: string }[];
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const dark = tone === "dark";

  return (
    <div className={cn("border-t", dark ? "border-white/14" : "border-line")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const btnId = `${base}-btn-${i}`;
        return (
          <div
            key={item.q}
            className={cn("border-b", dark ? "border-white/14" : "border-line")}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left group"
              >
                <span
                  className={cn(
                    "text-h3 transition-colors duration-200",
                    dark
                      ? "text-white group-hover:text-blue-300"
                      : "text-ink group-hover:text-blue-600"
                  )}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-200",
                    dark ? "border-white/25" : "border-line",
                    isOpen && "bg-blue-500 border-blue-500"
                  )}
                >
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: DUR.quick, ease: EASE.quick }}
                    className={cn(
                      "block text-[1.125rem] leading-none",
                      isOpen ? "text-white" : dark ? "text-white/70" : "text-slate-600"
                    )}
                  >
                    +
                  </motion.span>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: DUR.standard, ease: EASE.quick }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "pb-7 text-body measure",
                      dark ? "text-white/70" : "text-slate-600"
                    )}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
