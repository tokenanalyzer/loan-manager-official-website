import Image from "next/image";
import { COMPANY, PLAY_STORE_URL, APK_DOWNLOAD_URL, APP_SCREENSHOTS } from "@/content/company";
import { Button } from "./Button";

/**
 * APP SECTION
 *
 * While neither NEXT_PUBLIC_PLAY_STORE_URL nor NEXT_PUBLIC_APK_DOWNLOAD_URL
 * is set, renders an honest "coming soon" state with a notify option — never
 * a live-looking badge that goes nowhere. Once either env var is set, the
 * same markup switches to a real download link automatically, with no
 * further code change. Both can be live at once (e.g. a direct APK download
 * before the Play Store listing exists, then both once it does).
 */
export function AppSection() {
  const live = !!PLAY_STORE_URL || !!APK_DOWNLOAD_URL;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
      <div>
        {live ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              {PLAY_STORE_URL && (
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-6 py-4
                    text-white transition-colors hover:bg-white hover:text-abyss"
                >
                  <span className="font-semibold">Get it on Google Play</span>
                  <span aria-hidden>→</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {APK_DOWNLOAD_URL && (
                <a
                  href={APK_DOWNLOAD_URL}
                  className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-6 py-4
                    text-white transition-colors hover:bg-white hover:text-abyss"
                >
                  <span className="font-semibold">Download APK</span>
                  <span aria-hidden>→</span>
                </a>
              )}
            </div>
            {APK_DOWNLOAD_URL && (
              <p className="text-caption text-white/60 measure">
                Downloading directly means Android may ask you to allow
                installs from this source — that&apos;s expected for an app
                outside Google Play, not a sign of a problem.
              </p>
            )}
          </div>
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
  );
}
