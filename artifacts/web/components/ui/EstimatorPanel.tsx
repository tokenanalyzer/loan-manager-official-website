"use client";

import { useMemo, useState, useId } from "react";
import { motion } from "framer-motion";
import { emi, inr } from "@/lib/utils";
import { LIMITS } from "@/content/company";
import { StatedLimit } from "./StatedLimit";
import { DUR, EASE } from "@/lib/motion";

/**
 * ESTIMATOR PANEL
 *
 * Runs entirely in the browser. Nothing is transmitted, and the panel says so —
 * a calculator that demands a phone number before showing a result is the
 * category's most hated pattern.
 *
 * The StatedLimit sits in the same visual group as the figure, never below
 * the fold and never as a footnote.
 */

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
        <output
          htmlFor={id}
          className="tnum text-[1.0625rem] font-semibold text-ink"
        >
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

  const { monthly, total, interest } = useMemo(() => {
    const m = emi(amount, rate, years);
    const t = m * years * 12;
    return { monthly: m, total: t, interest: t - amount };
  }, [amount, rate, years]);

  return (
    <div className="relative rounded-xl border border-line bg-surface p-6 sm:p-9 overflow-hidden
      shadow-[0_1px_2px_rgba(18,23,47,0.04),0_18px_40px_-24px_rgba(18,23,47,0.22)]
      before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px
      before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent before:opacity-70">
      <div className="grid gap-9 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="space-y-7">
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

        <div className="flex flex-col justify-between gap-7">
          <div>
            <p className="font-mono text-mono-label uppercase text-slate-400">
              Indicative monthly EMI
            </p>
            <motion.p
              key={Math.round(monthly)}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.quick, ease: EASE.quick }}
              className="tnum mt-2 text-[2.75rem] md:text-[3.5rem] font-semibold leading-none tracking-[-0.03em] text-ink"
            >
              {inr(monthly)}
            </motion.p>

            <dl className="mt-7 space-y-3 border-t border-line pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-caption text-slate-600">Total interest</dt>
                <dd className="tnum text-caption font-medium">{inr(interest)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-caption text-slate-600">Total payable</dt>
                <dd className="tnum text-caption font-medium">{inr(total)}</dd>
              </div>
            </dl>
          </div>

          <StatedLimit lead={LIMITS.estimateLead}>{LIMITS.estimate}</StatedLimit>
        </div>
      </div>
    </div>
  );
}
