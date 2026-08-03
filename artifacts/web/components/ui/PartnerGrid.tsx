import Image from "next/image";
import { PARTNERS, type Partner } from "@/content/company";

/**
 * PARTNER GRID
 *
 * Renders nothing while `PARTNERS` is empty — a blank or "to be announced"
 * grid reads as "this company has no lenders", which is worse than showing
 * nothing. Populate `PARTNERS` in content/company.ts with real institution
 * names and marks and this activates with no layout change.
 */
export function PartnerGrid({ partners = PARTNERS }: { partners?: Partner[] }) {
  if (partners.length === 0) return null;

  return (
    <ul
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      aria-label="Partner institutions"
    >
      {partners.map((p) => (
        <li
          key={p.name}
          className="aspect-[16/9] rounded-sm border border-dashed border-white/18
            grid place-items-center p-4"
        >
          <Image
            src={p.logo}
            alt={p.name}
            width={140}
            height={48}
            className="h-auto w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
