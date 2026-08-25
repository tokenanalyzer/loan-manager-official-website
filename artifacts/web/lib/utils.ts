import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Indian numbering format. ₹23,37,850 — never ₹2,337,850. */
export function inr(value: number, withSymbol = true): string {
  const n = Math.round(value);
  const s = String(Math.abs(n));
  let out: string;
  if (s.length <= 3) out = s;
  else {
    const last3 = s.slice(-3);
    const rest = s.slice(0, -3);
    out = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
  }
  const sign = n < 0 ? "-" : "";
  return `${sign}${withSymbol ? "₹" : ""}${out}`;
}

/** Level EMI. Client-side only; nothing is transmitted. */
export function emi(principal: number, annualRate: number, years: number): number {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}

/** Inverse of emi() — the principal a given monthly instalment capacity supports. */
export function maxPrincipalFromEmi(
  emiCapacity: number,
  annualRate: number,
  years: number
): number {
  if (emiCapacity <= 0) return 0;
  const r = annualRate / 12 / 100;
  const n = years * 12;
  if (r === 0) return emiCapacity * n;
  const f = Math.pow(1 + r, n);
  return (emiCapacity * (f - 1)) / (r * f);
}

/**
 * Marketing site product slugs (`content/company.ts` PRODUCTS) -> the
 * Customer Web App's `categoryId` (`lib/app/constants.ts` LOAN_CATEGORIES,
 * that file lives in the customer-app half of this same package but isn't
 * imported here to keep the marketing bundle from pulling in app-only
 * code). "balance-transfer" has no single matching category — a balance
 * transfer is a request *type* selectable inside the wizard for several
 * categories, not a category itself — so it deliberately has no mapping;
 * callers should omit the `categoryId` param in that case and let the
 * wizard's own category picker handle it, same as a customer who arrives
 * with no category context at all.
 */
export const PRODUCT_SLUG_TO_APP_CATEGORY_ID: Record<string, string> = {
  "personal-loan": "personal",
  "home-loan": "home",
  "business-loan": "business",
  "education-loan": "education",
  "vehicle-loan": "vehicle",
  "loan-against-property": "lap",
};
