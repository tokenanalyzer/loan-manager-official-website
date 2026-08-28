import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/content/company";

/**
 * The 404 message body — shared by both notFound() entry points:
 * app/(marketing)/not-found.tsx (still reached when services/[slug],
 * insights/[slug] or legal/[doc] call notFound() mid-render) and the
 * root app/not-found.tsx (Next's router-level 404, reached since
 * [locationSlug]'s `dynamicParams = false` rejects unknown slugs before
 * app/(marketing)/layout.tsx ever mounts). One file so the message,
 * product links and CTAs can't drift between the two.
 */
export function NotFoundContent() {
  return (
    <div className="grad-depth text-white min-h-panel flex items-center">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-32">
        <p className="font-mono text-mono-label uppercase text-blue-300">Error 404</p>
        <h1 className="mt-8 text-display max-w-[16ch]">This page does not exist.</h1>
        <p className="mt-6 text-body-lg text-white/70 measure">
          The address may have changed, or the link may be incomplete. Here is
          where most people are heading.
        </p>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-w-[900px]">
          {PRODUCTS.slice(0, 6).map((p) => (
            <li key={p.slug} className="glass rounded-lg">
              <Link
                href={`/services/${p.slug}`}
                className="flex items-center justify-between gap-3 p-6 group hover:text-blue-300 transition-colors"
              >
                <span className="text-body font-medium">{p.name}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/" size="lg" arrow>Back to home</Button>
          <Button href="/contact" size="lg" variant="onDark">Talk to an advisor</Button>
        </div>
      </div>
    </div>
  );
}
