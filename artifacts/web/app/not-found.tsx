import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { NotFoundContent } from "@/components/sections/NotFoundContent";

/**
 * Root-level boundary — reached whenever Next's router rejects a path
 * before any route group's own layout mounts. That now includes an
 * unlisted /[locationSlug] (its `dynamicParams = false` rejects the slug at
 * the routing layer itself, so app/(marketing)/layout.tsx never runs for
 * it), plus any path that never matched a route at all (e.g. /foo/bar/baz).
 * Without this file, both cases fall through to Next's own unbranded
 * default 404. This reuses the exact same header, footer and message every
 * other marketing page already has — same components, no redesign.
 *
 * app/(marketing)/not-found.tsx is unaffected and still handles notFound()
 * thrown mid-render from services/[slug], insights/[slug] and legal/[doc].
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function RootNotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
