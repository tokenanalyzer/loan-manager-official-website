"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { COMPANY, PLAY_STORE_URL } from "@/content/company";

/** English <-> Hindi equivalents for the pages that have a Hindi version. */
const HI_EQUIVALENT: Record<string, string> = {
  "/": "/hi",
  "/process": "/hi/process",
  "/services/home-loan": "/hi/services/home-loan",
  "/services/personal-loan": "/hi/services/personal-loan",
  "/services/business-loan": "/hi/services/business-loan",
};
const EN_EQUIVALENT: Record<string, string> = Object.fromEntries(
  Object.entries(HI_EQUIVALENT).map(([en, hi]) => [hi, en])
);

const NAV = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/process" },
  { label: "Technology", href: "/technology" },
  { label: "For lenders", href: "/partners" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

/**
 * Glass permitted here — this surface genuinely floats over content.
 * The crossfade explains: you have left the top of the page.
 */
export function SiteHeader() {
  // Initialise from current scroll position so the header is correct on first
  // paint (avoids a flash of the un-lifted state on page load).
  const [lifted, setLifted] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.scrollY > 80 : false
  );
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHindi = pathname?.startsWith("/hi") ?? false;
  const langHref = isHindi ? (EN_EQUIVALENT[pathname!] ?? "/") : (HI_EQUIVALENT[pathname ?? "/"] ?? "/hi");

  const setLangPreference = (lang: "en" | "hi") => {
    try {
      window.localStorage.setItem("lm-lang", lang);
    } catch {
      // localStorage unavailable (private mode etc.) — the toggle still works, just isn't remembered.
    }
  };

  /**
   * rAF-throttled. A raw scroll handler writing className on every event
   * forces a style recalculation at scroll frequency; this coalesces to one
   * write per frame and only when the state actually changes.
   */
  useEffect(() => {
    let raf = 0;
    let last = window.scrollY > 80;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const next = window.scrollY > 80;
        if (next !== last) {
          last = next;
          setLifted(next);
        }
        raf = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /**
   * The mobile menu is a modal surface, so it must behave like one:
   * scroll locked, Escape closes it, focus moves in and is contained, and
   * focus returns to the trigger on close. Without this a keyboard user can
   * tab behind the overlay into content they cannot see.
   */
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((el) => el.offsetParent !== null);

    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    // Capture the trigger ref value at the time the effect runs so the cleanup
    // uses the same element even if the ref changes before cleanup fires.
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      trigger?.focus();
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding,background-color] duration-[320ms] ease-[cubic-bezier(0.2,0,0,1)]",
        // .glass assumes a dark backdrop behind it (see its comment in
        // globals.css) — fine for surfaces that only ever sit over dark
        // sections, but this header is fixed and scrolls over light
        // sections (bg-canvas/bg-surface) too, where translucent .glass
        // plus white nav text became unreadable. .glass-nav is the same
        // frosted family at high enough opacity to stay legible on its
        // own, regardless of what's scrolled behind it — already used
        // correctly for the mobile menu panel below.
        lifted ? "glass-nav py-3" : "py-5"
      )}
    >
      {/* premium glass micro-details — thin shimmering edge + soft under-glow, only once lifted */}
      <span
        aria-hidden
        className={cn(
          "nav-edge pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-500",
          lifted ? "opacity-70" : "opacity-0"
        )}
      />
      <span
        aria-hidden
        className={cn(
          "nav-glow pointer-events-none absolute inset-x-0 bottom-0 h-10 transition-opacity duration-500",
          lifted ? "opacity-100" : "opacity-0"
        )}
      />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 flex items-center justify-between gap-6">
        <Logo size={50} className="gap-4" animated />

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-9 shrink-0">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative whitespace-nowrap text-[0.9375rem] font-medium text-white/85 hover:text-white
                transition-colors duration-200
                after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0
                after:bg-blue-300 after:transition-[width] after:duration-200
                after:ease-[cubic-bezier(0.2,0,0,1)] hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <Link
            href={langHref}
            onClick={() => setLangPreference(isHindi ? "en" : "hi")}
            className="rounded-md border border-white/25 px-3.5 py-3 text-[0.8125rem] font-semibold text-white/85
              transition-colors hover:text-white hover:border-white/45"
            lang={isHindi ? "en" : "hi"}
          >
            {isHindi ? "EN" : "हिं"}
          </Link>
          {PLAY_STORE_URL && (
            <Link
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[0.8125rem] font-semibold text-white/85
                transition-colors hover:text-white"
            >
              Get the app
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          )}
          <Link
            href={COMPANY.contact.whatsappHref}
            className="whitespace-nowrap text-[0.8125rem] font-semibold text-white/85
              transition-colors hover:text-white"
          >
            WhatsApp
          </Link>

          {/* Existing-customer entry, deliberately its own visual tier: a
              lightly-filled pill (not plain text like the links above, not
              a full Button like the advisor CTA) so a returning customer
              can find it instantly without it competing with "Talk to an
              advisor" for primary attention. Same /app/login destination —
              it decides whether to show sign-in or bounce an
              already-authenticated visitor straight to /app. No separate
              "Existing customer?" label here — the header's content row is
              width-capped (max-w-[1320px] above) with zero slack once the
              full nav is showing, and that label doesn't fit without
              squeezing the logo. The full cue lives in the mobile menu
              below, where there is real room for it. */}
          <Link
            href="/app/login"
            className="whitespace-nowrap rounded-full border border-blue-300/40 px-4 py-2 text-[0.8125rem] font-semibold text-blue-100
              transition-[background-color,border-color,transform,color] duration-200 ease-[cubic-bezier(0.2,0,0,1)]
              hover:-translate-y-px hover:border-blue-200/70 hover:bg-blue-400/10 hover:text-white"
          >
            Login
          </Link>

          {/* The one dominant filled action in the header — every other
              entry here (language, Get the app, WhatsApp, Login) is
              deliberately lighter-weight so this is the largest, most
              filled thing in the row. */}
          <Button size="sm" href="/contact" arrow>
            Talk to an advisor
          </Button>
        </div>

        <button
          type="button"
          ref={triggerRef}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="xl:hidden size-11 grid place-items-center rounded-md border border-white/25 text-white"
        >
          <span aria-hidden className="relative block w-5 h-3.5">
            <span className={cn("absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("absolute inset-x-0 top-1/2 h-px bg-current transition-opacity duration-200", open && "opacity-0")} />
            <span className={cn("absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300", open && "-translate-y-[6px] -rotate-45")} />
          </span>
        </button>
      </div>

      {open && (
        <nav
          ref={panelRef}
          id="mobile-menu"
          aria-label="Mobile"
          aria-modal="true"
          role="dialog"
          className="xl:hidden fixed inset-x-0 top-[68px] bottom-0 glass-nav px-5 pt-6 pb-10 overflow-y-auto"
        >
          <ul className="divide-y divide-white/10">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 text-[1.25rem] font-semibold text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-6 border-t border-white/10">
            <span className="font-mono text-mono-label uppercase text-white/40 block mb-3">
              Calculators &amp; Tools
            </span>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/tools/eligibility"
                  onClick={() => setOpen(false)}
                  className="block text-body font-medium text-white/80 hover:text-white"
                >
                  Eligibility Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/emi"
                  onClick={() => setOpen(false)}
                  className="block text-body font-medium text-white/80 hover:text-white"
                >
                  EMI Estimator
                </Link>
              </li>
            </ul>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <Button href="/contact" arrow onClick={() => setOpen(false)}>Talk to an advisor</Button>
            <div>
              <p className="mb-2 text-center text-[0.8125rem] font-medium text-white/50">
                Existing customer?
              </p>
              <Button
                href="/app/login"
                onClick={() => setOpen(false)}
                className="w-full border-blue-300/40 text-blue-100 hover:border-blue-200/70 hover:bg-blue-400/10 hover:text-white"
                variant="onDark"
              >
                Login
              </Button>
            </div>
            <Button variant="onDark" href={COMPANY.contact.whatsappHref}>WhatsApp</Button>
            <Button variant="onDark" href={COMPANY.contact.phoneHref}>{COMPANY.contact.phone}</Button>
            <Button
              variant="onDark"
              href={langHref}
              onClick={() => {
                setLangPreference(isHindi ? "en" : "hi");
                setOpen(false);
              }}
            >
              {isHindi ? "English में देखें" : "हिंदी में देखें"}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
