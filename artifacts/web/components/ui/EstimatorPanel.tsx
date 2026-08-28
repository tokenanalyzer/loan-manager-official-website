"use client";

import { useEffect, useMemo, useRef, useState, useId } from "react";
import { motion } from "framer-motion";
import { emi, inr } from "@/lib/utils";
import { LIMITS } from "@/content/company";
import { StatedLimit } from "./StatedLimit";
import { Button } from "./Button";
import { DUR, EASE } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";

interface FieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}

function Field({ label, value, min, max, step, format, onChange }: FieldProps) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-caption text-slate-600">
          {label}
        </label>
        <output htmlFor={id} className="tnum text-[1.0625rem] font-semibold text-ink">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-track mt-3 w-full h-1.5 appearance-none rounded-full outline-offset-4
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
          [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-500
          [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab
          [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150
          [&::-webkit-slider-thumb]:active:scale-110
          [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2
          [&::-moz-range-thumb]:border-blue-500 [&::-moz-range-thumb]:cursor-grab"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </div>
  );
}

export function EstimatorPanel() {
  const [amount, setAmount] = useState(5_000_000);
  const [rate, setRate] = useState(8.75);
  const [years, setYears] = useState(20);

  // All figures below are derived from the same three inputs the sliders
  // already control — principal (amount) and interest (total - amount) are
  // never recalculated or estimated separately, only re-expressed as a
  // percentage of the same total for the bar below.
  const { monthly, total, interest, principalPct, interestPct } = useMemo(() => {
    const m = emi(amount, rate, years);
    const t = m * years * 12;
    const i = t - amount;
    return {
      monthly: m,
      total: t,
      interest: i,
      principalPct: (amount / t) * 100,
      interestPct: (i / t) * 100,
    };
  }, [amount, rate, years]);

  // Fires once, ~1.2s after the user stops adjusting a slider — not on the
  // initial render (the defaults aren't a "use"), and not once per drag
  // tick. The `hasInteracted` guard is what tells the two apart.
  const hasInteracted = useRef(false);
  useEffect(() => {
    if (!hasInteracted.current) {
      hasInteracted.current = true;
      return;
    }
    const t = setTimeout(() => trackEvent("emi_estimate_viewed"), 1200);
    return () => clearTimeout(t);
  }, [amount, rate, years]);

  return (
    <div
      className="relative rounded-xl border border-line bg-surface overflow-hidden
      shadow-[0_1px_2px_rgba(18,23,47,0.04),0_18px_40px_-24px_rgba(18,23,47,0.22)]
      before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:z-10
      before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent before:opacity-70"
    >
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        {/* Controls */}
        <div className="p-6 sm:p-9 lg:pr-8 space-y-7">
          <Field
            label="Loan amount"
            value={amount}
            min={500_000}
            max={50_000_000}
            step={100_000}
            format={(n) => inr(n)}
            onChange={setAmount}
          />
          <Field
            label="Interest rate"
            value={rate}
            min={6}
            max={18}
            step={0.05}
            format={(n) => `${n.toFixed(2)}%`}
            onChange={setRate}
          />
          <Field
            label="Tenure"
            value={years}
            min={1}
            max={30}
            step={1}
            format={(n) => `${n} ${n === 1 ? "year" : "years"}`}
            onChange={setYears}
          />
        </div>

        {/* Result panel — a visually distinct surface (accent-tinted, its
            own top edge and left divider on desktop) so the number reads as
            a dashboard result, not a form field beside other form fields. */}
        <div
          className="relative flex flex-col gap-7 p-6 sm:p-9 lg:pl-8
          border-t lg:border-t-0 lg:border-l border-line
          bg-gradient-to-br from-blue-500/[0.05] via-transparent to-transparent"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[3px] lg:left-0 lg:right-auto lg:top-0 lg:h-full lg:w-[3px] grad-signal"
          />

          <div>
            <p className="font-mono text-mono-label uppercase text-blue-600">
              Your estimated EMI
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <motion.span
                key={Math.round(monthly)}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DUR.quick, ease: EASE.quick }}
                className="tnum text-[2.75rem] md:text-[3.5rem] font-semibold leading-none tracking-[-0.03em] text-ink"
              >
                {inr(monthly)}
              </motion.span>
              <span className="text-caption font-medium text-slate-400">/ month</span>
            </div>
          </div>

          {/* Principal vs interest — a plain re-expression of amount/interest
              as a share of the same total, no separate calculation. */}
          <div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-line">
              <motion.span
                className="h-full bg-blue-500"
                initial={false}
                animate={{ width: `${principalPct}%` }}
                transition={{ duration: DUR.standard, ease: EASE.quick }}
              />
              <motion.span
                className="h-full bg-slate-300"
                initial={false}
                animate={{ width: `${interestPct}%` }}
                transition={{ duration: DUR.standard, ease: EASE.quick }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="flex items-center gap-2 text-caption text-slate-600">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-blue-500" />
                  Principal · {Math.round(principalPct)}%
                </dt>
                <dd className="tnum mt-1 text-body font-medium text-ink">{inr(amount)}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-caption text-slate-600">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-slate-300" />
                  Interest · {Math.round(interestPct)}%
                </dt>
                <dd className="tnum mt-1 text-body font-medium text-ink">{inr(interest)}</dd>
              </div>
            </dl>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
            <span className="text-caption text-slate-600">Total repayment</span>
            <span className="tnum text-body font-semibold text-ink">{inr(total)}</span>
          </div>

          <Button href="/tools/eligibility" arrow className="w-full sm:w-auto">
            Check your eligibility
          </Button>

          <StatedLimit lead={LIMITS.estimateLead}>{LIMITS.estimate}</StatedLimit>
        </div>
      </div>
    </div>
  );
}
