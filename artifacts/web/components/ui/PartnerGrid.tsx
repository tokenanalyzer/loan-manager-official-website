import { LIMITS } from "@/content/company";
import { StatedLimit } from "./StatedLimit";

/**
 * PARTNER GRID — designed empty state.
 *
 * Partner names and marks are not published yet. This renders an intentional
 * reserved grid rather than a placeholder logo, and accepts real marks later
 * with no layout change.
 */
export function PartnerGrid({ slots = 6 }: { slots?: number }) {
  return (
    <div>
      <ul
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        aria-label="Partner institutions — to be announced"
      >
        {Array.from({ length: slots }, (_, i) => (
          <li
            key={i}
            className="aspect-[16/9] rounded-sm border border-dashed border-white/18
              grid place-items-center text-center px-2"
          >
            <span className="font-mono text-[0.5625rem] tracking-[0.16em] uppercase text-white/35 leading-relaxed">
              To be
              <br />
              announced
            </span>
          </li>
        ))}
      </ul>
      <StatedLimit title="Note" tone="dark" className="mt-8">
        {LIMITS.partners} This section is built so they can be added without any
        change to the layout.
      </StatedLimit>
    </div>
  );
}
