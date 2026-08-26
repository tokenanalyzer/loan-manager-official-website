"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Leader } from "@/content/company";
import { onBrandEnergy } from "@/lib/brandEnergyBus";

const ENERGIZED_MS = 3400;

/**
 * CREDENTIAL CARD
 *
 * Named accountability, as a compact leadership-profile card — a circular
 * avatar beside the name/role, not a full-bleed portrait. Two reasons for
 * the circular crop specifically: it reads as a credential (a signature
 * block), not a portrait gallery, and a tight circular crop centered on the
 * face is also the safest available treatment for a source photo whose
 * framing/background isn't perfectly level — it forgives that far better
 * than a hard-edged rectangle would, with no retouching of the photo
 * itself. Where a photograph has not been supplied, renders a composed
 * typographic state (initials) — never a stock portrait, never a
 * silhouette.
 *
 * `energyDelay` staggers the arrival glow that fires when the hero logo
 * (this same page, above) is hovered for ~2s — see lib/brandEnergyBus. Each
 * card receives its own glowing ring a beat after the one before it,
 * rather than both lighting up as a single simultaneous flash.
 */
export function CredentialCard({
  person,
  energyDelay = 0,
}: {
  person: Leader;
  energyDelay?: number;
}) {
  const reduce = useReducedMotion();
  const [energized, setEnergized] = useState(false);
  const arriveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduce) return;
    const unsubscribe = onBrandEnergy(() => {
      if (arriveTimer.current) clearTimeout(arriveTimer.current);
      if (settleTimer.current) clearTimeout(settleTimer.current);
      arriveTimer.current = setTimeout(() => {
        setEnergized(true);
        settleTimer.current = setTimeout(() => setEnergized(false), ENERGIZED_MS);
      }, energyDelay * 1000);
    });
    return () => {
      unsubscribe();
      if (arriveTimer.current) clearTimeout(arriveTimer.current);
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, [reduce, energyDelay]);

  const namePending = person.name.startsWith("[");
  const initials = person.name
    .replace(/[[\]]/g, "")
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <article
      className="relative rounded-xl border border-line bg-surface overflow-hidden p-6 sm:p-7
      shadow-[0_1px_2px_rgba(18,23,47,0.04),0_18px_40px_-24px_rgba(18,23,47,0.22)]
      before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:z-10
      before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent before:opacity-70
      transition-[transform,box-shadow,border-color] duration-[420ms] ease-[cubic-bezier(0.2,0,0,1)]
      hover:-translate-y-1.5 hover:shadow-[0_1px_2px_rgba(18,23,47,0.04),0_24px_48px_-20px_rgba(29,111,242,0.28)]"
      style={
        energized
          ? {
              borderColor: "rgba(127,178,255,0.6)",
              boxShadow:
                "0 1px 2px rgba(18,23,47,0.04), 0 28px 56px -20px rgba(29,111,242,0.4)",
            }
          : undefined
      }
    >
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Circular avatar — 96px on mobile, 144px from sm up (within the
            140–160px target). A tight face-biased crop, not the previous
            full-bleed contain, so the circle mask does the heavy lifting on
            an imperfectly-level source photo without touching the asset. */}
        <div className="relative shrink-0 size-24 sm:size-36 rounded-full overflow-hidden bg-navy-900 ring-1 ring-black/[0.06]">
          {person.photo ? (
            <Image
              src={person.photo}
              alt={`${person.name}, ${person.role}`}
              fill
              sizes="144px"
              className="object-cover object-[center_18%] grayscale-[6%] contrast-[1.03] transition-[filter] duration-700"
              style={{ filter: energized ? "brightness(1.12) saturate(1.06)" : undefined }}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center grad-depth">
              <span className="font-mono text-[1.1rem] sm:text-[1.35rem] tracking-[0.1em] text-blue-300/70">
                {initials || "—"}
              </span>
            </div>
          )}

          {/* arrival glow — the settled energy from the hero logo's hover interaction */}
          <AnimatePresence>
            {energized && !reduce && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeOut" } }}
              >
                <motion.span
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 70% at 50% 38%, rgba(122,158,255,0.35) 0%, transparent 72%)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.55] }}
                  transition={{ duration: 1.1, ease: "easeOut", times: [0, 0.4, 1] }}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full ring-2 ring-inset ring-blue-300/50"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="min-w-0">
          {namePending ? (
            <p className="font-mono text-mono-label uppercase text-slate-400">
              Name to be announced
            </p>
          ) : (
            <h3 className="text-h3 leading-tight">{person.name}</h3>
          )}
          <p className="mt-1 text-caption font-medium text-blue-600">{person.role}</p>
          {!person.photo && (
            <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.14em] uppercase text-slate-400">
              Photograph pending
            </p>
          )}
        </div>
      </div>

      <p className="mt-6 border-t border-line pt-5 text-caption text-slate-600">
        <span className="font-mono text-mono-label uppercase text-slate-400 block mb-1.5">
          Accountable for
        </span>
        {person.accountableFor}
      </p>
      {person.experience && (
        <p className="mt-4 text-caption font-medium text-ink">{person.experience}</p>
      )}
    </article>
  );
}
