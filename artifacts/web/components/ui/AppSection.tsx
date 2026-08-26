import Image from "next/image";
import { COMPANY, PLAY_STORE_URL, APP_SCREENSHOTS } from "@/content/company";
import { Button } from "./Button";

/**
 * APP SECTION
 *
 * Two genuinely different products, kept visually distinct so neither
 * overstates the other: the Customer Web Portal (`/app/login`) is live
 * today — real Google Sign-In, real application tracking, no install —
 * and gets the primary position. The Android app below it keeps its own
 * honest "coming soon" state while NEXT_PUBLIC_PLAY_STORE_URL is unset —
 * never a live-looking badge that goes nowhere. Once that env var is set,
 * the Android half switches to a real badge and download link
 * automatically, with no further code change.
 */
export function AppSection() {
  const live = !!PLAY_STORE_URL;

  return (
    <div className="flex flex-col gap-14">
      <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-8 md:p-10">
        <span className="font-mono text-mono-label uppercase text-blue-300">
          Customer portal · live now
        </span>
        <h3 className="mt-4 text-h2 max-w-[22ch]">
          Sign in and manage your loan from any browser.
        </h3>
        <p className="mt-4 text-body-lg text-white/70 measure">
          Once you have applied, the {COMPANY.brand} customer portal is where you
          track your application&apos;s status, upload or replace documents, and
          keep your profile current — the same account, no app to install.
        </p>
        <div className="mt-7">
          <Button href="/app/login" size="lg" arrow>
            Open customer portal
          </Button>
        </div>
      </div>

      <div>
        <span className="font-mono text-mono-label uppercase text-white/40">
          Prefer a native app?
        </span>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div>
            {live ? (
          <a
            href={PLAY_STORE_URL!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-6 py-4
              text-white transition-colors hover:bg-white hover:text-abyss"
          >
            <span className="font-semibold">Get it on Google Play</span>
            <span aria-hidden>→</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <>
            <span className="inline-block rounded-sm bg-white/10 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/70">
              Coming soon to Google Play
            </span>
            <p className="mt-5 text-body-lg text-white/70 measure">
              The {COMPANY.brand} app is not live yet. Message us and we will let
              you know the day it is available — nothing else, no other
              communication.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                href={`${COMPANY.contact.whatsappHref}?text=${encodeURIComponent(
                  `Hi, please notify me when the ${COMPANY.brand} app is live on Google Play.`
                )}`}
                variant="onDark"
                arrow
              >
                Notify me on WhatsApp
              </Button>
              <Button
                href={`mailto:${COMPANY.contact.email}?subject=Notify%20me%20when%20the%20app%20is%20live`}
                variant="onDark"
              >
                Notify me by email
              </Button>
            </div>
          </>
        )}
      </div>

      {APP_SCREENSHOTS.length > 0 && (
        <div className="flex gap-4 overflow-x-auto">
          {APP_SCREENSHOTS.map((s) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={220}
              height={476}
              className="h-auto w-[160px] shrink-0 rounded-xl border border-white/14 sm:w-[200px]"
            />
          ))}
        </div>
      )}
        </div>
      </div>
    </div>
  );
}
