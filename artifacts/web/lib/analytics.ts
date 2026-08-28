declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires a GA4 event via the global `gtag` that components/analytics/
 * Analytics.tsx installs — and does nothing at all when GA4 isn't
 * configured (`NEXT_PUBLIC_GA_MEASUREMENT_ID` unset) or hasn't finished
 * loading yet. Safe to call unconditionally from any client component.
 *
 * Never pass PII (name, phone, email, address) as a param — GA4's terms
 * prohibit it, and nothing in this codebase's event calls should need to.
 */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
