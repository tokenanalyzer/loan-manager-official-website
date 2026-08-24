"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared field primitives for the application wizard — one aria pattern
 * (aria-invalid/aria-describedby/role="alert"), reused across every step
 * instead of repeated per-field, mirroring the marketing site's own
 * `EnquiryForm.tsx` conventions rather than inventing a new one.
 */

interface FieldWrapProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: (props: { id: string; describedBy: string | undefined; invalid: boolean }) => ReactNode;
}

function FieldWrap({ label, error, hint, required, children }: FieldWrapProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-caption font-medium text-ink mb-1.5">
        {label}
        {required && <span className="text-error"> *</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-caption text-error">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={hintId} className="mt-1.5 text-caption text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full rounded-md border bg-surface px-4 py-3 outline-none text-ink transition-colors";
const inputTone = (invalid: boolean) =>
  invalid ? "border-error" : "border-line focus:border-blue-500";

export function TextField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  placeholder,
  autoComplete,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
}) {
  return (
    <FieldWrap label={label} error={error} hint={hint} required={required}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={maxLength}
          style={{ fontSize: "max(1rem, 16px)" }}
          className={cn(inputBase, inputTone(invalid))}
        />
      )}
    </FieldWrap>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  placeholder,
  prefix,
}: {
  label: string;
  value: number | undefined;
  onChange: (v: number | undefined) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  placeholder?: string;
  prefix?: string;
}) {
  return (
    <FieldWrap label={label} error={error} hint={hint} required={required}>
      {({ id, describedBy, invalid }) => (
        <div className={cn("flex items-center rounded-md border bg-surface overflow-hidden", inputTone(invalid))}>
          {prefix && <span className="pl-4 pr-1 text-body text-slate-400">{prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode="numeric"
            value={value ?? ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^\d]/g, "");
              onChange(digits === "" ? undefined : Number(digits));
            }}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            placeholder={placeholder}
            style={{ fontSize: "max(1rem, 16px)" }}
            className={cn("flex-1 py-3 pr-4 outline-none text-ink bg-transparent", prefix ? "pl-1" : "pl-4")}
          />
        </div>
      )}
    </FieldWrap>
  );
}

export function DateField({
  label,
  value,
  onChange,
  error,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <FieldWrap label={label} error={error} required={required}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          style={{ fontSize: "max(1rem, 16px)" }}
          className={cn(inputBase, inputTone(invalid))}
        />
      )}
    </FieldWrap>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  required,
  placeholder = "Select…",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <FieldWrap label={label} error={error} required={required}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          style={{ fontSize: "max(1rem, 16px)" }}
          className={cn(inputBase, inputTone(invalid), !value && "text-slate-400")}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="text-ink">
              {opt}
            </option>
          ))}
        </select>
      )}
    </FieldWrap>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2.5 text-body text-ink cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4.5 rounded border-line accent-[var(--color-blue-500)]"
      />
      {label}
    </label>
  );
}

export function StepGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>;
}
