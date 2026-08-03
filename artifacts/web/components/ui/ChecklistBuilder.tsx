"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCT_DETAIL } from "@/content/products";
import { PRODUCTS, type ProductSlug } from "@/content/company";
import { DUR, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

type Employment = "salaried" | "self-employed";

/**
 * DOCUMENT CHECKLIST
 *
 * The highest-value asset on the site: exactly what a nervous applicant
 * searches for at 11pm. Never gated — no email, no phone, no account.
 * Selections and ticks live in component state only; nothing is transmitted.
 */
export function ChecklistBuilder() {
  const [product, setProduct] = useState<ProductSlug>("home-loan");
  const [employment, setEmployment] = useState<Employment>("salaried");
  const [done, setDone] = useState<Set<string>>(new Set());

  const detail = PRODUCT_DETAIL[product];

  const groups = useMemo(() => {
    return detail.documents.filter((g) => {
      const l = g.group.toLowerCase();
      if (l.includes("salaried") && employment !== "salaried") return false;
      if (l.includes("self-employed") && employment !== "self-employed") return false;
      return true;
    });
  }, [detail, employment]);

  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const complete = groups.reduce(
    (n, g) => n + g.items.filter((i) => done.has(`${g.group}:${i}`)).length,
    0
  );
  const pct = total ? Math.round((complete / total) * 100) : 0;

  function toggle(key: string) {
    setDone((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  const shareText = encodeURIComponent(
    `${detail.name} — document checklist (${employment})\n\n` +
      groups
        .map((g) => `${g.group}\n` + g.items.map((i) => `• ${i}`).join("\n"))
        .join("\n\n") +
      `\n\nFrom loanmanagerapp.com`
  );

  return (
    <div className="rounded-xl border border-line bg-surface shadow-md overflow-hidden">
      {/* Controls */}
      <div className="border-b border-line p-6 sm:p-8 space-y-7">
        <fieldset>
          <legend className="font-mono text-mono-label uppercase text-slate-400">
            Loan type
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRODUCTS.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setProduct(p.slug)}
                aria-pressed={product === p.slug}
                className={cn(
                  "min-h-11 rounded-sm border px-4 py-3 text-caption font-medium transition-all duration-200",
                  product === p.slug
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-line text-slate-600 hover:border-ink hover:text-ink"
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-mono text-mono-label uppercase text-slate-400">
            Employment
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["salaried", "self-employed"] as Employment[]).map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmployment(e)}
                aria-pressed={employment === e}
                className={cn(
                  "min-h-11 rounded-sm border px-4 py-3 text-caption font-medium capitalize transition-all duration-200",
                  employment === e
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-line text-slate-600 hover:border-ink hover:text-ink"
                )}
              >
                {e}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Progress — explains how far through gathering you are */}
      <div className="flex items-center gap-5 border-b border-line px-6 py-5 sm:px-8">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full grad-signal"
            animate={{ width: `${pct}%` }}
            transition={{ duration: DUR.standard, ease: EASE.quick }}
          />
        </div>
        <span className="tnum shrink-0 text-caption font-medium text-slate-600">
          {complete} / {total}
        </span>
      </div>

      {/* The list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${product}-${employment}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: DUR.quick, ease: EASE.quick }}
          className="divide-y divide-line"
        >
          {groups.map((g) => (
            <section key={g.group} className="p-6 sm:p-8">
              {/* h2, not h3 — the page h1 has no intervening h2 above this
                  component, and the explicit classes already fully control
                  the type size, so the tag change carries no visual effect. */}
              <h2 className="font-mono text-mono-label uppercase text-blue-600">
                {g.group}
              </h2>
              <ul className="mt-5 space-y-1">
                {g.items.map((item) => {
                  const key = `${g.group}:${item}`;
                  const checked = done.has(key);
                  return (
                    <li key={key}>
                      <label className="flex min-h-11 cursor-pointer items-start gap-3.5 rounded-sm py-3 transition-colors hover:bg-canvas">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(key)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 transition-all duration-200",
                            "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue-500 peer-focus-visible:outline-offset-2",
                            checked
                              ? "border-verified bg-verified"
                              : "border-line bg-surface"
                          )}
                        >
                          {checked && (
                            <motion.svg
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: DUR.instant }}
                              viewBox="0 0 12 12"
                              className="size-3"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M2 6.2 4.8 9 10 3.4" />
                            </motion.svg>
                          )}
                        </span>
                        <span
                          className={cn(
                            "text-body transition-colors",
                            checked ? "text-slate-400 line-through" : "text-ink"
                          )}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap gap-3 border-t border-line bg-canvas p-6 sm:p-8">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => typeof window !== "undefined" && window.print()}
        >
          Print this list
        </Button>
        <Button
          variant="secondary"
          size="sm"
          href={`https://wa.me/?text=${shareText}`}
        >
          Send to WhatsApp
        </Button>
        <p className="w-full text-caption text-slate-400">
          Nothing on this page is submitted anywhere. Your selections stay in
          this browser tab.
        </p>
      </div>
    </div>
  );
}
