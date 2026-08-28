import type { Metadata } from "next";
import { NotFoundContent } from "@/components/sections/NotFoundContent";

/**
 * Without its own `robots` field this page inherited the root layout's
 * sitewide default (`index: true, follow: true`) — the wrong signal for a
 * 404, and (per the audit) it also emitted a second, separately-injected
 * `noindex` tag alongside it. Setting it explicitly here replaces the
 * inherited value instead of stacking a second directive.
 *
 * Still reached today by notFound() thrown mid-render from services/[slug],
 * insights/[slug] and legal/[doc] — already wrapped in SiteHeader/SiteFooter
 * by app/(marketing)/layout.tsx, so no chrome is added here.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent />;
}
