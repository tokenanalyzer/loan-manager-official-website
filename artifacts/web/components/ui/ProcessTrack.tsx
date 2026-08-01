"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/content/company";

gsap.registerPlugin(ScrollTrigger);

/**
 * PROCESS TRACK
 *
 * The only component that earns GSAP. A scroll-linked rule draws through the
 * four stages as the section passes, and each stage resolves as the rule
 * reaches it.
 *
 * What it explains: this is a sequence with a direction and a duration —
 * you are being shown a mechanism, not a list of features.
 *
 * Reduced motion: the rule renders complete and static, all stages resolved.
 */
export function ProcessTrack() {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = el.querySelector<HTMLElement>("[data-track-fill]");
    const steps = gsap.utils.toArray<HTMLElement>("[data-track-step]", el);

    if (reduce) {
      if (line) line.style.transform = "scaleY(1)";
      steps.forEach((s) => s.classList.add("is-live"));
      return;
    }

    const ctx = gsap.context(() => {
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 72%",
              end: "bottom 62%",
              scrub: 0.4,
            },
          }
        );
      }

      steps.forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 68%",
          once: true,
          onEnter: () => step.classList.add("is-live"),
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative mt-14 md:mt-20">
      {/* the track */}
      <span
        aria-hidden
        className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-line"
      />
      <span
        aria-hidden
        data-track-fill
        className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px origin-top grad-signal"
        style={{ transform: "scaleY(0)" }}
      />

      {PROCESS.map((step) => (
        <li
          key={step.n}
          data-track-step
          className="group relative grid grid-cols-[24px_1fr] md:grid-cols-[32px_1fr] gap-5 md:gap-8 pb-12 md:pb-16 last:pb-0 [&.is-live_[data-dot]]:bg-blue-500 [&.is-live_[data-dot]]:border-blue-500 [&.is-live_[data-body]]:opacity-100 [&.is-live_[data-body]]:translate-y-0"
        >
          <span
            aria-hidden
            data-dot
            className="mt-1.5 size-[23px] md:size-[31px] rounded-full border-2 border-line bg-canvas transition-[background-color,border-color] duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
          <div
            data-body
            className="translate-y-3 opacity-0 transition-[opacity,transform] duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-mono-label uppercase text-blue-600">
                {step.n}
              </span>
              <h3 className="text-h3">{step.title}</h3>
              <span className="font-mono text-caption text-slate-400 tnum">
                {step.duration}
              </span>
            </div>
            <p className="mt-3 text-body text-slate-600 measure">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
