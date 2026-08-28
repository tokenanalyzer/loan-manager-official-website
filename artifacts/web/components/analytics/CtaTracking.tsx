"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

/**
 * One delegated click listener for the CTAs that already exist on every
 * marketing page (header, footer, product/location pages, contact) —
 * phone links, WhatsApp links, and the two lead-intent destinations
 * ("Talk to an advisor" -> /contact, "Check eligibility"/apply -> /app/login).
 * Matching by href pattern means zero changes to Button/Link usage sites
 * across the codebase: nothing to wire up per-page, nothing to keep in sync
 * as new CTAs are added elsewhere using the same components.
 *
 * A no-op (via trackEvent) until GA4 is configured — see lib/analytics.ts.
 */
export function CtaTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest("a[href]");
      const href = link?.getAttribute("href");
      if (!href) return;

      const params = { link_url: href, page_path: pathname ?? "" };

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", params);
      } else if (href.includes("wa.me")) {
        trackEvent("whatsapp_click", params);
      } else if (href === "/contact" || href.startsWith("/contact?") || href.startsWith("/contact#")) {
        trackEvent("lead_cta_click", params);
      } else if (href.startsWith("/app/login")) {
        trackEvent("apply_cta_click", params);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
