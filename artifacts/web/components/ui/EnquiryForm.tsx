"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { submitEnquiry, type EnquiryResult } from "@/app/actions";
import { PRODUCTS, COMPANY } from "@/content/company";
import { Button } from "./Button";
import { DUR, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const initial: EnquiryResult | null = null;

function Err({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-caption text-error">
      {msg}
    </p>
  );
}

const field =
  "w-full rounded-xs border bg-surface px-4 py-3.5 text-body text-ink " +
  "placeholder:text-slate-400 transition-[border-color,box-shadow] duration-150 " +
  "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40";

/**
 * ENQUIRY FORM
 *
 * Asks for the minimum that makes the next step possible: name, phone, city,
 * service. No PAN, no income, no date of birth — those belong in the app,
 * behind authentication.
 *
 * Consent is specific, unbundled and never pre-ticked. If submission fails,
 * the form degrades into a working conversation rather than losing the message.
 */
export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryResult | null, FormData>(
    async (_prev, formData) => submitEnquiry(formData),
    initial
  );

  const fieldErrors = state && !state.ok ? state.fields : undefined;

  // Fires once per successful submission — `state` only gets a new `{ ok:
  // true }` reference when the action actually resolves, not on unrelated
  // re-renders. No PII: just the fact that a submission succeeded.
  useEffect(() => {
    if (state?.ok) trackEvent("contact_form_submit");
  }, [state]);

  if (state?.ok) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={(el) => el?.focus()}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.standard, ease: EASE.deliberate }}
        className="rounded-lg border border-line bg-surface p-9 text-center outline-none"
      >
        <span
          aria-hidden
          className="mx-auto grid size-14 place-items-center rounded-full bg-verified/10"
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="var(--color-verified)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12.5 9.5 18 20 7" />
          </svg>
        </span>
        <h3 className="mt-6 text-h3">We have your enquiry.</h3>
        <p className="mt-3 text-body text-slate-600 mx-auto max-w-[46ch]">
          A named advisor will come back to you. If it is urgent, WhatsApp or
          call — that reaches us fastest.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href={COMPANY.contact.whatsappHref} variant="secondary" size="sm">
            WhatsApp
          </Button>
          <Button href={COMPANY.contact.phoneHref} variant="secondary" size="sm">
            {COMPANY.contact.phone}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      aria-busy={pending}
      className="rounded-lg border border-line bg-surface p-6 sm:p-9"
    >
      <AnimatePresence>
        {state && !state.ok && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-7 rounded-xs border border-error/30 bg-error/5 px-4 py-3.5 text-caption text-error"
          >
            {state.error}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="block text-caption font-medium">
            Your name
          </label>
          <input
            id="name" name="name" type="text" required autoComplete="name"
            aria-describedby={fieldErrors?.name ? "err-name" : undefined}
            aria-invalid={!!fieldErrors?.name}
            className={cn(field, fieldErrors?.name ? "border-error" : "border-line")}
          />
          <Err id="err-name" msg={fieldErrors?.name} />
        </div>

        <div>
          <label htmlFor="phone" className="block text-caption font-medium">
            Mobile number
          </label>
          <input
            id="phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel"
            placeholder="+91"
            aria-describedby={fieldErrors?.phone ? "err-phone" : "hint-phone"}
            aria-invalid={!!fieldErrors?.phone}
            className={cn(field, fieldErrors?.phone ? "border-error" : "border-line")}
          />
          <Err id="err-phone" msg={fieldErrors?.phone} />
          {!fieldErrors?.phone && (
            <p id="hint-phone" className="mt-2 text-caption text-slate-400">
              So an advisor can call you back. Never shared with a lender without
              your consent.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="block text-caption font-medium">
            City
          </label>
          <input
            id="city" name="city" type="text" required autoComplete="address-level2"
            aria-describedby={fieldErrors?.city ? "err-city" : "hint-city"}
            aria-invalid={!!fieldErrors?.city}
            className={cn(field, fieldErrors?.city ? "border-error" : "border-line")}
          />
          <Err id="err-city" msg={fieldErrors?.city} />
          {!fieldErrors?.city && (
            <p id="hint-city" className="mt-2 text-caption text-slate-400">
              So we can match you with institutions active in your area.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="product" className="block text-caption font-medium">
            What is this about?
          </label>
          <select
            id="product" name="product" required defaultValue="home-loan"
            className={cn(field, "border-line appearance-none")}
          >
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-caption font-medium">
            Your question <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id="message" name="message" rows={4}
            placeholder="Describe your situation in your own words. There is no wrong way to write this."
            className={cn(field, "border-line resize-y")}
          />
        </div>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Consent — specific, unbundled, never pre-ticked */}
      <fieldset className="mt-8 space-y-4 border-t border-line pt-7">
        <legend className="sr-only">Consent</legend>

        <label className="flex cursor-pointer items-start gap-3.5">
          <input
            type="checkbox" name="consentProcessing" required
            aria-describedby={fieldErrors?.consentProcessing ? "err-consent" : undefined}
            className="mt-1 size-[18px] shrink-0 accent-[var(--color-blue-500)]"
          />
          <span className="text-caption text-slate-600">
            I agree that Loan Manager may process these details to respond to my
            enquiry, as described in the{" "}
            <Link href="/legal/privacy-policy" className="text-blue-600 underline underline-offset-2">
              Privacy Policy
            </Link>. <span className="text-error">*</span>
          </span>
        </label>
        <Err id="err-consent" msg={fieldErrors?.consentProcessing} />

        <label className="flex cursor-pointer items-start gap-3.5">
          <input
            type="checkbox" name="consentMarketing"
            className="mt-1 size-[18px] shrink-0 accent-[var(--color-blue-500)]"
          />
          <span className="text-caption text-slate-600">
            Optional — I would also like occasional updates. You can withdraw
            this at any time, and declining changes nothing about your enquiry.
          </span>
        </label>
      </fieldset>

      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your enquiry" : ""}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending} arrow={!pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-caption text-slate-400">
          No documents. No PAN. Those stay in the app.
        </p>
      </div>
    </form>
  );
}
