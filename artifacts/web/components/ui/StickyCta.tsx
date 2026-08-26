"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

interface Props {
  href: string;
  label: string;
}

/**
 * A single-action floating CTA for long pages (service detail, process,
 * the eligibility tool) — the page's own primary CTA is only ever seen
 * once, at the top; this keeps one action reachable however far the
 * visitor has scrolled, without a second competing button anywhere.
 *
 * Deliberately a small corner pill, never a full-width bar — it can only
 * ever cover its own footprint, never a content column. Appears once the
 * visitor has scrolled roughly a screen past the top (past the page's own
 * primary CTA, which lives in the hero) and hides again as soon as the
 * shared `<footer>` (which carries its own closing links/CTAs) enters the
 * viewport at all — an `IntersectionObserver` against the real footer
 * element, not a guessed pixel distance from the bottom of the document,
 * so this can never end up overlapping footer content on a page whose
 * trailing content (PageClose, footer columns, the legal block) happens
 * to be taller than some fixed assumption.
 */
export function StickyCta({ href, label }: Props) {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    let lastPastHero = false;

    const evaluate = () => {
      const next = window.scrollY > window.innerHeight * 0.85;
      if (next !== lastPastHero) {
        lastPastHero = next;
        setPastHero(next);
      }
      rafRef.current = 0;
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(!!entry?.isIntersecting), {
      rootMargin: "0px 0px -1px 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !footerVisible;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex justify-center px-5 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ paddingBottom: "max(1.125rem, env(safe-area-inset-bottom))" }}
    >
      <Button
        href={href}
        size="md"
        arrow
        tabIndex={visible ? undefined : -1}
        className="shadow-[0_12px_32px_-8px_rgba(18,23,47,0.35)]"
      >
        {label}
      </Button>
    </div>
  );
}
