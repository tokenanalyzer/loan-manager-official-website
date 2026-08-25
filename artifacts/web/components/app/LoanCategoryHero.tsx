"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LOAN_CATEGORIES, LOAN_CATEGORY_BOUNDS, CATEGORY_GRADIENTS } from "@/lib/app/constants";
import { maxPrincipalFromEmi, inr, cn } from "@/lib/utils";
import type { LoanApplication, CustomerProfile } from "@/lib/app/types";
import {
  CategoryPersonIcon,
  CategoryHomeIcon,
  CategoryBusinessIcon,
  CategoryEducationIcon,
  CategoryVehicleIcon,
  CategoryPropertyIcon,
} from "@/components/app/icons";
import {
  PersonWithPhoneArt,
  HouseArt,
  StorefrontArt,
  EducationArt,
  VehicleArt,
  PremiumPropertyArt,
} from "@/components/app/CategoryArtwork";

/**
 * Home dashboard's promotional carousel — reproduces the Flutter app's
 * `_LoanCategoryHero` (`apps/customer-app/lib/features/home/
 * home_screen.dart`): one card per loan category, auto-advancing every
 * 4s, swipeable/draggable, with a per-category "eligible up to" estimate
 * computed the same way Flutter's `HomeDashboardData.eligibilityByCategory`
 * does (50%-of-income FOIR affordability, reverse-amortized over the
 * category's max tenure at its indicative mid-point rate, capped at the
 * category max). That estimator already exists in this codebase as
 * `maxPrincipalFromEmi` (used by the marketing site's EligibilityChecker)
 * — reused here rather than re-implemented.
 */
const CATEGORY_ICON: Record<string, typeof CategoryPersonIcon> = {
  personal: CategoryPersonIcon,
  home: CategoryHomeIcon,
  business: CategoryBusinessIcon,
  education: CategoryEducationIcon,
  vehicle: CategoryVehicleIcon,
  lap: CategoryPropertyIcon,
};

const CATEGORY_ART: Record<string, typeof PersonWithPhoneArt> = {
  personal: PersonWithPhoneArt,
  home: HouseArt,
  business: StorefrontArt,
  education: EducationArt,
  vehicle: VehicleArt,
  lap: PremiumPropertyArt,
};

const AUTO_ADVANCE_MS = 4000;
const DEFAULT_GRADIENT = ["#1B1B45", "#3730A3", "#6366F1"] as const;

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function eligibleAmountFor(categoryId: string, monthlyIncome: number, existingMonthlyEmi: number): number | null {
  const bounds = LOAN_CATEGORY_BOUNDS[categoryId];
  if (!bounds || monthlyIncome <= 0) return null;
  const affordableEmi = monthlyIncome * 0.5 - existingMonthlyEmi;
  if (affordableEmi <= 0) return null;
  const years = bounds.maxTermMonths / 12;
  const midpointRate = (bounds.indicativeRateMin + bounds.indicativeRateMax) / 2;
  const amount = Math.max(0, Math.min(maxPrincipalFromEmi(affordableEmi, midpointRate, years), bounds.maxAmount));
  return amount >= bounds.minAmount ? amount : null;
}

/** Eases the eligibility figure in on first paint — matches Flutter's `AnimatedCurrency`. */
function useCountUp(target: number | null, durationMs = 700): number {
  const [value, setValue] = useState(0);
  const shownRef = useRef(0);
  useEffect(() => {
    if (target == null) {
      shownRef.current = 0;
      return;
    }
    const from = shownRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + (target - from) * eased;
      setValue(next);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        shownRef.current = target;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return target == null ? 0 : value;
}

/**
 * Shrinks the eligible-amount text to fit its available width, never
 * grows it — mirrors Flutter's `FittedBox(fit: BoxFit.scaleDown,
 * alignment: Alignment.centerLeft)` around `AnimatedCurrency`
 * (`_HeroCategoryContent` in `home_screen.dart`). Measures against
 * `finalText` (the settled target, e.g. LAP's "₹2,00,00,000") rather
 * than the currently-animating count-up value, since the target is
 * always at least as wide as any intermediate frame — this keeps the
 * scale factor constant for the whole count-up instead of jittering as
 * digits are added.
 */
function useShrinkToFit(finalText: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;
    const available = container.clientWidth;
    const natural = measure.scrollWidth;
    if (!available || !natural || natural <= available) {
      setScale(1);
      return;
    }
    setScale(Math.max(available / natural, 0.5));
  }, [finalText]);
  return { containerRef, measureRef, scale };
}

function HeroCard({
  category,
  eligibleAmount,
  onOpen,
}: {
  category: (typeof LOAN_CATEGORIES)[number];
  eligibleAmount: number | null;
  onOpen: () => void;
}) {
  const [g1, g2, g3] = CATEGORY_GRADIENTS[category.id] ?? DEFAULT_GRADIENT;
  const Icon = CATEGORY_ICON[category.id] ?? CategoryPersonIcon;
  const Art = CATEGORY_ART[category.id] ?? PersonWithPhoneArt;
  const animatedAmount = useCountUp(eligibleAmount);
  const finalAmountText = eligibleAmount != null ? inr(eligibleAmount) : "";
  const { containerRef, measureRef, scale } = useShrinkToFit(finalAmountText);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative h-48 w-full shrink-0 snap-center overflow-hidden rounded-[22px] text-left
        transition-transform active:scale-[0.98]"
      style={{
        backgroundImage: `linear-gradient(135deg, ${g1}, ${g2}, ${g3})`,
        boxShadow: `0 12px 24px 0 ${hexToRgba(g2, 0.32)}`,
      }}
    >
      {/* Illustration sits behind the scrim, in the card's lower-right —
          same layering as Flutter's art-painter-then-scrim-then-content
          stack in PremiumLoanCard. */}
      <Art className="pointer-events-none absolute -bottom-2 -right-2 h-[78%] w-[62%] opacity-95" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.28) 100%)" }}
      />
      <div className="relative flex h-full flex-col p-5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="flex shrink-0 size-8 items-center justify-center rounded-full border border-white/40
              bg-white/20 backdrop-blur-md"
          >
            <Icon className="size-4 text-white" />
          </span>
          <p className="min-w-0 truncate text-body font-semibold text-white">{category.name}</p>
        </div>
        <p className="mb-2 mt-1 max-w-[66%] text-caption leading-snug text-white/70 line-clamp-2">
          {category.description}
        </p>
        <div className="mt-auto">
          {eligibleAmount != null ? (
            <>
              <p className="mb-0.5 text-caption text-white/70">Eligible up to</p>
              <div ref={containerRef} className="relative mb-1 max-w-[66%] overflow-hidden">
                <span
                  ref={measureRef}
                  aria-hidden
                  className="invisible absolute whitespace-nowrap text-h3 font-bold"
                >
                  {finalAmountText}
                </span>
                <p
                  className="inline-block origin-left whitespace-nowrap text-h3 font-bold text-white"
                  style={{ transform: `scale(${scale})` }}
                >
                  {inr(animatedAmount)}
                </p>
              </div>
            </>
          ) : (
            <p className="mb-1 max-w-[66%] text-body text-white">Add your income to see your eligibility</p>
          )}
        </div>
      </div>
    </button>
  );
}

export function LoanCategoryHero({
  applications,
  customerProfile,
}: {
  applications: LoanApplication[];
  customerProfile: CustomerProfile | null;
}) {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // Continuous (fractional) scroll position in card-widths — drives the
  // per-card depth-scale below every animation frame while scrolling,
  // separate from `index` (which only changes, rAF-debounced, once
  // rounded). Mirrors Flutter's `PageController.page` (a double, not an
  // int) feeding `_LoanCategoryHeroState._pageOf`.
  const [progress, setProgress] = useState(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const monthlyIncome = Number(customerProfile?.monthlyIncome ?? 0);
  const existingMonthlyEmi = applications.reduce((sum, a) => sum + (a.loan?.monthlyInstallment ?? 0), 0);

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  }, []);

  // Auto-advance, created once — mirrors Flutter's Timer.periodic in initState:
  // a fixed-period timer whose target is recomputed from the *current* index
  // each tick, so a manual swipe changes where it continues from without
  // resetting or fighting the schedule.
  useEffect(() => {
    const timer = setInterval(() => {
      if (draggingRef.current) return;
      setIndex((i) => {
        const next = (i + 1) % LOAN_CATEGORIES.length;
        scrollToIndex(next);
        return next;
      });
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [scrollToIndex]);

  // Keep `index` (for the dots) in sync with whatever actually scrolled the
  // track — auto-advance, native touch swipe, or the manual mouse-drag below.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        const p = track.scrollLeft / track.clientWidth;
        setProgress(p);
        const i = Math.round(p);
        setIndex((prev) => (prev !== i ? i : prev));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Click-and-drag for desktop mouse users — touch already gets native
  // momentum scrolling via scroll-snap, so this only engages for mouse
  // pointers and leaves touch/pen input untouched.
  //
  // Pointer capture is deliberately NOT taken on pointerdown — capturing
  // immediately redirects the pointer's subsequent compatibility mouse
  // events (and the click Chrome synthesizes from them) to the capturing
  // element, which silently swallowed plain card taps (confirmed live:
  // a real click, or a `computer` tool simulated one, stopped reaching
  // the card's onClick entirely once capture was taken on pointerdown,
  // while a raw `button.click()` still worked — isolating the cause to
  // capture, not the onClick wiring itself). Capture is instead taken
  // lazily, only once real movement crosses a small threshold, so a
  // stationary click never engages it and reaches the button normally.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let captured = false;
    let capturedPointerId = -1;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      draggingRef.current = true;
      dragDistanceRef.current = 0;
      dragStartXRef.current = e.clientX;
      dragStartScrollRef.current = track.scrollLeft;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const delta = e.clientX - dragStartXRef.current;
      dragDistanceRef.current = Math.abs(delta);
      if (!captured && dragDistanceRef.current > 3) {
        track.setPointerCapture(e.pointerId);
        captured = true;
        capturedPointerId = e.pointerId;
      }
      track.scrollLeft = dragStartScrollRef.current - delta;
    };
    const endDrag = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      if (track.clientWidth) {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        scrollToIndex(i);
        setIndex(i);
      }
      if (captured) {
        track.releasePointerCapture(capturedPointerId);
        captured = false;
      }
    };

    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", endDrag);
      track.removeEventListener("pointercancel", endDrag);
    };
  }, [scrollToIndex]);

  return (
    <div className="mb-8">
      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-[22px]
          [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {LOAN_CATEGORIES.map((category, i) => {
          // Mirrors Flutter's `Transform.scale(scale: 1 - distance.abs() * 0.06)`
          // in `_LoanCategoryHero`'s `AnimatedBuilder` — the focused card sits at
          // scale 1, neighbors shrink slightly as they cross during a transition.
          const distance = Math.min(Math.abs(progress - i), 1);
          const depthScale = 1 - distance * 0.06;
          return (
            <div
              key={category.id}
              className="w-full shrink-0 snap-center"
              style={{ transform: `scale(${depthScale})` }}
            >
              <HeroCard
                category={category}
                eligibleAmount={eligibleAmountFor(category.id, monthlyIncome, existingMonthlyEmi)}
                onOpen={() => {
                  // A drag that moved the track shouldn't also register as a tap.
                  if (dragDistanceRef.current > 5) return;
                  router.push(`/app/applications/new?categoryId=${category.id}`);
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {LOAN_CATEGORIES.map((category, i) => (
          <span
            key={category.id}
            className={cn(
              "h-1.5 rounded-full transition-all duration-200",
              i === index ? "w-4 bg-blue-600/90" : "w-1.5 bg-blue-600/25",
            )}
          />
        ))}
      </div>
    </div>
  );
}
