import Image from "next/image";
import type { Leader } from "@/content/company";

/**
 * CREDENTIAL CARD
 *
 * Named accountability. Where a photograph has not been supplied, renders a
 * composed typographic state — never a stock portrait, never a silhouette.
 */
export function CredentialCard({ person }: { person: Leader }) {
  const initials = person.name
    .replace(/[[\]]/g, "")
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <article className="rounded-lg border border-line bg-surface overflow-hidden shadow-md
      transition-[transform,box-shadow] duration-[320ms] ease-[cubic-bezier(0.2,0,0,1)]
      hover:-translate-y-1.5 hover:shadow-lg">
      <div className="relative aspect-[4/5] bg-navy-900">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={`${person.name}, ${person.role}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center grad-depth">
            <span
              aria-hidden
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 22px)",
              }}
            />
            <div className="relative text-center px-6">
              <span className="font-mono text-[2rem] tracking-[0.12em] text-blue-300/70">
                {initials || "—"}
              </span>
              <span className="mt-4 block font-mono text-[0.5625rem] tracking-[0.18em] uppercase text-white/35 leading-relaxed">
                Photograph
                <br />
                pending
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-h3">{person.name}</h3>
        <p className="mt-1 text-caption font-medium text-blue-600">{person.role}</p>
        <p className="mt-4 border-t border-line pt-4 text-caption text-slate-600">
          <span className="font-mono text-mono-label uppercase text-slate-400 block mb-1.5">
            Accountable for
          </span>
          {person.accountableFor}
        </p>
      </div>
    </article>
  );
}
