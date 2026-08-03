import Link from "next/link";
import { locationsByCity } from "@/content/locations";

/** Site-wide "areas we serve" — every city, every product that has a location page. */
export function AllAreasWeServe() {
  const groups = locationsByCity();
  if (groups.every((g) => g.pages.length === 0)) return null;

  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {groups.map((g) => (
        <div key={g.city}>
          <span className="font-mono text-mono-label uppercase text-slate-400">{g.city}</span>
          <ul className="mt-4 space-y-2.5">
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="text-body text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {p.productName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
