"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/app/auth-context";
import { DesktopAppNav, MobileAppNav } from "./AppNav";
import { SignOutIcon, NotificationsIcon } from "./icons";

const PUBLIC_APP_ROUTES = ["/app/login", "/app/session-expired"];

/**
 * The customer app's own shell — deliberately not the marketing site's
 * `SiteHeader`/`SiteFooter`. Reuses the design system's tokens/colours
 * (see `app/globals.css`) and the official mark, but is laid out as a
 * practical dashboard: a sidebar on desktop, a bottom tab bar on mobile
 * (`AppNav`), not a marketing page.
 *
 * Public routes (`/app/login`, `/app/session-expired`) render a minimal
 * centered shell with no nav and no auth requirement — everything else
 * gets the full authenticated chrome. The nav/chrome choice here is a UX
 * convenience only; the real access control is the backend guard on every
 * API call (see `lib/app/use-auth-guard.ts`).
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const isPublicRoute = PUBLIC_APP_ROUTES.includes(pathname);

  if (isPublicRoute) {
    return (
      <div className="min-h-svh flex flex-col bg-canvas">
        <header className="px-6 py-6">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/brand/logo.png" alt="" width={30} height={34} className="shrink-0" />
            <span className="font-extrabold tracking-[0.08em] text-[0.9375rem] text-ink">
              LOAN <span className="text-blue-600">MANAGER</span>
            </span>
          </Link>
        </header>
        <main id="main" className="flex-1 flex items-center justify-center px-4 pb-16">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-canvas md:grid md:grid-cols-[240px_1fr]">
      <aside className="hidden md:flex md:flex-col md:gap-8 md:border-r md:border-line md:bg-surface md:p-5">
        <Link href="/app" className="inline-flex items-center gap-2.5 px-1">
          <Image src="/brand/logo.png" alt="" width={28} height={31} className="shrink-0" />
          <span className="font-extrabold tracking-[0.08em] text-[0.875rem] text-ink">
            LOAN <span className="text-blue-600">MANAGER</span>
          </span>
        </Link>
        <DesktopAppNav />
        <div className="mt-auto border-t border-line pt-4">
          {profile?.fullName || profile?.phone ? (
            <p className="text-caption text-slate-600 px-3.5 mb-2 truncate">
              {profile.fullName ?? profile.phone}
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => void signOut()}
            className="flex w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-[0.9375rem] font-medium
              text-slate-600 hover:bg-ink/[0.045] hover:text-ink transition-colors"
          >
            <SignOutIcon className="size-5" />
            Sign out
          </button>
        </div>
      </aside>

      {/* min-w-0 is load-bearing: a CSS grid item defaults to min-width: auto,
          so without it this column refuses to shrink below the intrinsic
          width of its widest descendant (the hero carousel's un-scrolled
          track) and the whole page grows a horizontal scrollbar instead of
          the carousel scrolling within its own bounds. */}
      <div className="flex min-w-0 flex-col min-h-svh">
        <header
          className="md:hidden sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line
            bg-surface/95 backdrop-blur px-4 py-3.5"
        >
          <Link href="/app" className="inline-flex items-center gap-2">
            <Image src="/brand/logo.png" alt="" width={24} height={27} className="shrink-0" />
            <span className="font-extrabold tracking-[0.08em] text-[0.8125rem] text-ink">
              LOAN <span className="text-blue-600">MANAGER</span>
            </span>
          </Link>
          <div className="flex items-center gap-1">
            {/* Notifications isn't a bottom tab on mobile (matching the
                Flutter APK's 4-tab set — see AppNav.tsx) — this bell is
                where that entry point lives instead. */}
            <Link
              href="/app/notifications"
              aria-label="Notifications"
              className={cn(
                "flex items-center justify-center size-9 rounded-md text-slate-600",
                "hover:bg-ink/[0.045] hover:text-ink transition-colors",
              )}
            >
              <NotificationsIcon className="size-5" />
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              aria-label="Sign out"
              className={cn(
                "flex items-center justify-center size-9 rounded-md text-slate-600",
                "hover:bg-ink/[0.045] hover:text-ink transition-colors",
              )}
            >
              <SignOutIcon className="size-5" />
            </button>
          </div>
        </header>

        <main id="main" className="flex-1 px-4 py-6 pb-24 md:px-6 md:py-8 md:pb-8 lg:px-8 xl:px-10">
          <div className="mx-auto w-full max-w-[1680px]">{children}</div>
        </main>

        <MobileAppNav />
      </div>
    </div>
  );
}
