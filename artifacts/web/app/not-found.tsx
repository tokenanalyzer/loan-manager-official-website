import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/content/company";

export default function NotFound() {
  return (
    <div className="grad-depth text-white min-h-panel flex items-center">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-32">
        <p className="font-mono text-mono-label uppercase text-blue-300">Error 404</p>
        <h1 className="mt-8 text-display max-w-[16ch]">This page does not exist.</h1>
        <p className="mt-6 text-body-lg text-white/70 measure">
          The address may have changed, or the link may be incomplete. Here is
          where most people are heading.
        </p>
        <ul className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-3 bg-white/12 max-w-[900px]">
          {PRODUCTS.slice(0, 6).map((p) => (
            <li key={p.slug} className="bg-navy-900">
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
