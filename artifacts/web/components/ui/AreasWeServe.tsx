import Link from "next/link";
import { LOCATIONS } from "@/content/locations";
import type { ProductSlug } from "@/content/company";

/** Links to this product's location pages. Renders nothing if none exist yet. */
export function AreasWeServe({ productSlug }: { productSlug: ProductSlug }) {
  const pages = LOCATIONS.filter((l) => l.productSlug === productSlug);
  if (pages.length === 0) return null;

  return (
    <div>
      <span className="font-mono text-mono-label uppercase text-slate-400">
        Areas we serve
      </span>
      <ul className="mt-5 flex flex-wrap gap-3">
        {pages.map((l) => (
          <li key={l.slug}>
            <Link
              href={`/${l.slug}`}
              className="inline-block rounded-md border border-line bg-surface px-4 py-2.5 text-caption font-medium text-ink
                transition-colors hover:border-blue-500 hover:text-blue-600"
            >
              {l.city}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
