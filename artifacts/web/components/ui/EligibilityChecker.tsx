"use client";

import { useEffect, useMemo, useState, useId } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, COMPANY, LIMITS } from "@/content/company";
import { cn, inr, maxPrincipalFromEmi, PRODUCT_SLUG_TO_APP_CATEGORY_ID } from "@/lib/utils";
import { StatedLimit } from "./StatedLimit";
import { Button } from "./Button";
import { DUR, EASE } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";

/**
 * ELIGIBILITY CHECKER
 *
 * Runs entirely in the browser, exactly like EstimatorPanel. Nothing is
 * transmitted at any point while answering questions — the only moment data
 * leaves the browser is the user's own click on "Continue on WhatsApp",
 * which opens wa.me with a prefilled summary. No form, no auto-capture.
 */

type Employment = "salaried" | "self-employed";
type CreditBand = "750+" | "700-749" | "650-699" | "below-650" | "unknown";

interface Answers {
  productSlug: string;
  amount: number;
  income: number;
  employment: Employment;
  existingEmis: number;
  city: string;
  creditBand: CreditBand;
}

/** Representative assumptions for an indicative estimate only — never a quote. */
const PRODUCT_ASSUMPTIONS: Record<string, { rate: number; years: number }> = {
  "home-loan": { rate: 8.75, years: 20 },
  "loan-against-property": { rate: 9.5, years: 15 },
  "business-loan": { rate: 14, years: 5 },
  "personal-loan": { rate: 15, years: 5 },
  "education-loan": { rate: 10, years: 10 },
  "vehicle-loan": { rate: 9, years: 7 },
  "balance-transfer": { rate: 8.75, years: 20 },
};

const CREDIT_OPTIONS: { value: CreditBand; label: string }[] = [
  { value: "750+", label: "750 and above" },
  { value: "700-749", label: "700 to 749" },
  { value: "650-699", label: "650 to 699" },
  { value: "below-650", label: "Below 650" },
  { value: "unknown", label: "I don't know" },
];

const STEPS = 6;

function ProgressBar({ step }: { step: number }) {
  const pct = ((step + 1) / STEPS) * 100;
  return (
    <div className="mb-10">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-mono-label uppercase text-slate-400">
          Question {Math.min(step + 1, STEPS)} of {STEPS}
        </span>
        <span className="font-mono text-mono-label uppercase text-slate-400">
          Runs in your browser
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-line overflow-hidden">
        <motion.div
          className="h-full rounded-full grad-signal"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: DUR.standard, ease: EASE.quick }}
        />
      </div>
    </div>
  );
}

function StepShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: DUR.standard, ease: EASE.quick }}
    >
      {children}
    </motion.div>
  );
}

function ChoiceGrid<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            "rounded-lg border p-5 text-left text-body font-medium transition-colors duration-200",
            value === o.value
              ? "border-blue-500 bg-blue-500/[0.06] text-ink"
              : "border-line bg-surface text-slate-600 hover:border-ink/30"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-caption text-slate-600">
          {label}
        </label>
        <output htmlFor={id} className="tnum text-[1.375rem] font-semibold text-ink">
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
        className="range-track mt-4 w-full h-1.5 appearance-none rounded-full outline-offset-4
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
          [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-500
          [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab
          [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2
          [&::-moz-range-thumb]:border-blue-500 [&::-moz-range-thumb]:cursor-grab"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </div>
  );
}

const AMOUNT_PRESETS = [
  { label: "₹10L", value: 1_000_000 },
  { label: "₹25L", value: 2_500_000 },
  { label: "₹50L", value: 5_000_000 },
  { label: "₹1Cr", value: 10_000_000 },
];

const INCOME_PRESETS = [
  { label: "₹35,000", value: 35_000 },
  { label: "₹50,000", value: 50_000 },
  { label: "₹75,000", value: 75_000 },
  { label: "₹1,00,000", value: 100_000 },
];

const EMI_PRESETS = [
  { label: "₹0 (None)", value: 0 },
  { label: "₹10,000", value: 10_000 },
  { label: "₹25,000", value: 25_000 },
];

const CITY_PRESETS = [
  { label: "Thane", value: "Thane" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Navi Mumbai", value: "Navi Mumbai" },
];

function PresetChips<T extends number | string>({
  options,
  value,
  onSelect,
  isCity = false,
}: {
  options: { label: string; value: T }[];
  value: T;
  onSelect: (v: T) => void;
  isCity?: boolean;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quick presets">
      {options.map((opt) => {
        const isSelected = isCity
          ? String(value).trim().toLowerCase() === String(opt.value).trim().toLowerCase()
          : value === opt.value;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => onSelect(opt.value)}
            aria-pressed={isSelected}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-caption font-medium transition-colors duration-150",
              isSelected
                ? "border border-blue-500 bg-blue-500/10 text-blue-600 font-semibold"
                : "border border-line bg-surface text-slate-600 hover:border-ink/30 hover:text-ink"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

const DEFAULT_ANSWERS: Answers = {
  productSlug: "",
  amount: 1_000_000,
  income: 60_000,
  employment: "salaried",
  existingEmis: 0,
  city: "",
  creditBand: "unknown",
};

function getStepHelperCue(step: number, answers: Answers): string | null {
  switch (step) {
    case 0:
      return !answers.productSlug ? "Select a loan type to continue" : null;
    case 1:
      return answers.amount <= 0 ? "Select a loan amount to continue" : null;
    case 2:
      return answers.income <= 0 ? "Select your monthly income to continue" : null;
    case 4:
      return answers.city.trim().length === 0 ? "Enter your city to continue" : null;
    default:
      return null;
  }
}

export function EligibilityChecker() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(() => {
    const p = searchParams.get("product");
    const c = searchParams.get("city");
    const validProduct = p && PRODUCTS.some((prod) => prod.slug === p) ? p : "";
    const validCity = c && typeof c === "string" ? c.trim().slice(0, 50) : "";
    return {
      ...DEFAULT_ANSWERS,
      productSlug: validProduct,
      city: validCity,
    };
  });


  const result = useMemo(() => {
    const assumption = PRODUCT_ASSUMPTIONS[a.productSlug] ?? { rate: 10.5, years: 15 };
    // Indicative affordability: available monthly capacity after existing
    // obligations, translated into a principal at representative terms.
    const availableCapacity = Math.max(a.income * 0.5 - a.existingEmis, 0);
    const indicativeAmount = maxPrincipalFromEmi(
      availableCapacity,
      assumption.rate,
      assumption.years
    );
    const shortfall = a.existingEmis >= a.income * 0.5;
    const monthsToImprove = shortfall ? "typically 3 to 6 months of steady repayment" : null;
    const likely = indicativeAmount >= a.amount * 0.6 && !shortfall;
    return { indicativeAmount, shortfall, monthsToImprove, likely, assumption, availableCapacity };
  }, [a]);

  const product = PRODUCTS.find((p) => p.slug === a.productSlug);
  const applyCategoryId = a.productSlug ? PRODUCT_SLUG_TO_APP_CATEGORY_ID[a.productSlug] : undefined;
  const applyHref = applyCategoryId ? `/app/login?categoryId=${applyCategoryId}` : "/app/login";

  const waMessage = useMemo(() => {
    const lines = [
      "Hi, I just used the eligibility check on the website. Here is a summary:",
      product ? `Loan type: ${product.name}` : "",
      `Amount needed: ${inr(a.amount)}`,
      `Monthly income: ${inr(a.income)} (${a.employment === "salaried" ? "salaried" : "self-employed"})`,
      `Existing EMIs: ${inr(a.existingEmis)}/month`,
      a.city ? `City: ${a.city}` : "",
      `Credit score band: ${CREDIT_OPTIONS.find((c) => c.value === a.creditBand)?.label ?? "Not known"}`,
      result.shortfall
        ? "Indicative status: Existing obligations are high relative to income; seeking structuring guidance."
        : `Indicative estimate shown: ${inr(result.indicativeAmount)} (not an offer)`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [a, product, result.indicativeAmount, result.shortfall]);

  const canAdvance = [
    !!a.productSlug,
    a.amount > 0,
    a.income > 0,
    true,
    a.city.trim().length > 0,
    true,
  ];

  const helperCue = !canAdvance[step] ? getStepHelperCue(step, a) : null;

  const isResult = step >= STEPS;

  // Fires once when the result screen is first reached — not on every
  // re-render while it stays visible, and not for answers alone (someone
  // still mid-flow hasn't "completed" it). No PII: loan type only.
  useEffect(() => {
    if (isResult) trackEvent("eligibility_check_completed", { product: a.productSlug || "unspecified" });
  }, [isResult, a.productSlug]);

  return (
    <div
      className="relative rounded-xl border border-line bg-surface p-6 sm:p-9 overflow-hidden
      shadow-[0_1px_2px_rgba(18,23,47,0.04),0_18px_40px_-24px_rgba(18,23,47,0.22)]
      before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px
      before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent before:opacity-70"
    >
      {!isResult && <ProgressBar step={step} />}

      <AnimatePresence mode="wait">
        {step === 0 && (
          <StepShell key="0">
            <h3 className="text-h2">What is the loan for?</h3>
            <div className="mt-7">
              <ChoiceGrid
                options={PRODUCTS.map((p) => ({ value: p.slug, label: p.name }))}
                value={a.productSlug || null}
                onChange={(v) => setA((s) => ({ ...s, productSlug: v }))}
              />
            </div>
          </StepShell>
        )}

        {step === 1 && (
          <StepShell key="1">
            <h3 className="text-h2">Approximately how much do you need?</h3>
            <div className="mt-7">
              <SliderField
                label="Loan amount"
                value={a.amount}
                min={100_000}
                max={20_000_000}
                step={50_000}
                format={(n) => inr(n)}
                onChange={(v) => setA((s) => ({ ...s, amount: v }))}
              />
              <PresetChips
                options={AMOUNT_PRESETS}
                value={a.amount}
                onSelect={(v) => setA((s) => ({ ...s, amount: v }))}
              />
            </div>
          </StepShell>
        )}

        {step === 2 && (
          <StepShell key="2">
            <h3 className="text-h2">Your monthly income, and how you earn it.</h3>
            <div className="mt-7 space-y-7">
              <ChoiceGrid
                options={[
                  { value: "salaried" as Employment, label: "Salaried" },
                  { value: "self-employed" as Employment, label: "Self-employed" },
                ]}
                value={a.employment}
                onChange={(v) => setA((s) => ({ ...s, employment: v }))}
              />
              <SliderField
                label="Monthly income"
                value={a.income}
                min={10_000}
                max={1_000_000}
                step={5_000}
                format={(n) => inr(n)}
                onChange={(v) => setA((s) => ({ ...s, income: v }))}
              />
                <PresetChips
                  options={INCOME_PRESETS}
                  value={a.income}
                  onSelect={(v) => setA((s) => ({ ...s, income: v }))}
                />
            </div>
          </StepShell>
        )}

        {step === 3 && (
          <StepShell key="3">
            <h3 className="text-h2">Total of your existing EMIs, per month.</h3>
            <p className="mt-3 text-body text-slate-600">
              Include every running loan and credit card minimum due. Enter 0 if none.
            </p>
            <div className="mt-7">
              <SliderField
                label="Existing EMIs"
                value={a.existingEmis}
                min={0}
                max={500_000}
                step={1_000}
                format={(n) => inr(n)}
                onChange={(v) => setA((s) => ({ ...s, existingEmis: v }))}
              />
              <PresetChips
                options={EMI_PRESETS}
                value={a.existingEmis}
                onSelect={(v) => setA((s) => ({ ...s, existingEmis: v }))}
              />
            </div>
          </StepShell>
        )}

        {step === 4 && (
          <StepShell key="4">
            <h3 className="text-h2">Which city are you in?</h3>
            <div className="mt-7">
              <label htmlFor="eligibility-city" className="text-caption text-slate-600">
                City
              </label>
              <input
                id="eligibility-city"
                type="text"
                value={a.city}
                onChange={(e) => setA((s) => ({ ...s, city: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (canAdvance[4]) {
                      setStep((s) => s + 1);
                    }
                  }
                }}
                placeholder="e.g. Thane"
                autoComplete="address-level2"
                className="mt-2 w-full rounded-md border border-line bg-canvas px-4 py-3.5 text-body text-ink
                  outline-none transition-colors focus:border-blue-500"
              />
              <PresetChips
                options={CITY_PRESETS}
                value={a.city}
                isCity
                onSelect={(v) => setA((s) => ({ ...s, city: v }))}
              />
            </div>
          </StepShell>
        )}

        {step === 5 && (
          <StepShell key="5">
            <h3 className="text-h2">Rough credit score band.</h3>
            <p className="mt-3 text-body text-slate-600">
              An honest &ldquo;I don&apos;t know&rdquo; is completely fine — it changes nothing about
              what we tell you next.
            </p>
            <div className="mt-7">
              <ChoiceGrid options={CREDIT_OPTIONS} value={a.creditBand} onChange={(v) => setA((s) => ({ ...s, creditBand: v }))} />
            </div>
          </StepShell>
        )}

        {isResult && (
          <StepShell key="result">
            <span className="font-mono text-mono-label uppercase text-slate-400">
              Your indicative result
            </span>
            {result.shortfall ? (
              <>
                <h3 className="mt-3 text-h1 max-w-[18ch]">Not quite ready yet — and here is why.</h3>
                <p className="mt-5 text-body-lg text-slate-600 measure">
                  Based on what you entered, your existing monthly EMIs are already high relative
                  to your income, which is the single biggest thing lenders weigh before anything
                  else. This usually changes with {result.monthsToImprove}: paying down or closing
                  an existing obligation, or a documented rise in income.
                </p>
              </>
            ) : (
              <>
                <h3 className="mt-3 text-h1 max-w-[18ch]">An indicative range for your file.</h3>
                <p className="mt-5 tnum text-[2.5rem] md:text-[3rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                  Up to {inr(result.indicativeAmount)}
                </p>
                <p className="mt-5 text-body-lg text-slate-600 measure">
                  {result.likely
                    ? "This is in range for what you told us you need — preparation quality is what typically decides the outcome from here."
                    : "This indicative figure is below what you told us you need. A larger down payment, a longer tenure, or a co-applicant's income are the usual ways to close that gap — worth raising on WhatsApp."}
                </p>
              </>
            )}

            {/* Indicative calculation transparency breakdown */}
            <div className="mt-7 rounded-lg border border-line bg-canvas/60 p-5">
              <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                <span className="font-mono text-mono-label uppercase text-slate-400">
                  Indicative calculation factors
                </span>
                <span className="font-mono text-mono-label text-slate-400">
                  Benchmark model
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <dt className="text-caption text-slate-500">Monthly EMI capacity</dt>
                  <dd className="tnum mt-1 text-body font-semibold text-ink">
                    {result.shortfall ? "₹0" : inr(result.availableCapacity)}
                    <span className="text-caption font-normal text-slate-400"> /mo</span>
                  </dd>
                  <p className="mt-0.5 text-[0.75rem] leading-normal text-slate-500">
                    {result.shortfall
                      ? "Obligations exceed ~50% FOIR ceiling"
                      : "Approx. 50% FOIR net capacity"}
                  </p>
                </div>
                <div>
                  <dt className="text-caption text-slate-500">Benchmark rate</dt>
                  <dd className="tnum mt-1 text-body font-semibold text-ink">
                    {result.assumption.rate}% p.a.
                  </dd>
                  <p className="mt-0.5 text-[0.75rem] leading-normal text-slate-500">
                    Illustrative category rate
                  </p>
                </div>
                <div>
                  <dt className="text-caption text-slate-500">Indicative tenure</dt>
                  <dd className="tnum mt-1 text-body font-semibold text-ink">
                    {result.assumption.years} years
                    <span className="text-caption font-normal text-slate-400"> ({result.assumption.years * 12} mo)</span>
                  </dd>
                  <p className="mt-0.5 text-[0.75rem] leading-normal text-slate-500">
                    Standard baseline term
                  </p>
                </div>
              </dl>
              <p className="mt-4 border-t border-line/70 pt-3 text-[0.75rem] text-slate-500">
                Indicative figures only. Derived via standard reducing-balance amortisation from your input surplus and illustrative market benchmarks. The lending institution independently evaluates and determines sanctioned amount, interest rate, and term.
              </p>
            </div>

            <div className="mt-8">
              <StatedLimit lead={LIMITS.estimateLead}>{LIMITS.estimate}</StatedLimit>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {!result.shortfall && (
                <Button href={applyHref} size="lg" arrow>
                  Apply Now
                </Button>
              )}
              <Button
                href={`${COMPANY.contact.whatsappHref}?text=${encodeURIComponent(waMessage)}`}
                size="lg"
                variant={result.shortfall ? "primary" : "secondary"}
                arrow={result.shortfall}
              >
                Continue on WhatsApp
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  setA(DEFAULT_ANSWERS);
                  setStep(0);
                }}
              >
                Start again
              </Button>
            </div>
            <p className="mt-5 text-caption text-slate-500 max-w-[60ch]">
              Continuing on WhatsApp is the only step that shares anything you entered here — and
              it happens only when you tap the button above. Applying takes just the loan type
              forward, nothing else you entered on this page.
            </p>
          </StepShell>
        )}
      </AnimatePresence>

      {!isResult && (
        <div className="mt-10 border-t border-line pt-7">
          <div className="flex items-center justify-between gap-3">
            <Button
              variant="secondary"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className={step === 0 ? "invisible" : ""}
            >
              Back
            </Button>
            <div className="flex items-center gap-3">
              {helperCue && (
                <span
                  role="status"
                  aria-live="polite"
                  className="hidden text-caption font-medium text-slate-400 sm:inline"
                >
                  {helperCue}
                </span>
              )}
              <Button
                disabled={!canAdvance[step]}
                onClick={() => setStep((s) => s + 1)}
                arrow
              >
                {step === STEPS - 1 ? "See my result" : "Next"}
              </Button>
            </div>
          </div>
          {helperCue && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2.5 text-right text-caption font-medium text-slate-400 sm:hidden"
            >
              {helperCue}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
