"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  DashboardIcon,
  HomeTabIcon,
  ApplicationsIcon,
  DocumentsIcon,
  NotificationsIcon,
  ProfileIcon,
} from "./icons";

const ITEMS = [
  { href: "/app", label: "Dashboard", Icon: DashboardIcon, exact: true },
  { href: "/app/applications", label: "Applications", Icon: ApplicationsIcon, exact: false },
  { href: "/app/documents", label: "Documents", Icon: DocumentsIcon, exact: false },
  { href: "/app/notifications", label: "Notifications", Icon: NotificationsIcon, exact: false },
  { href: "/app/profile", label: "Profile", Icon: ProfileIcon, exact: false },
] as const;

/**
 * The Flutter APK's bottom-tab set (`AppShell._destinations` in
 * `apps/customer-app/lib/core/navigation/app_shell.dart`): Home, Loans,
 * Documents, Profile — 4 tabs, not 5. Notifications isn't a tab there;
 * it's reached via a bell icon Flutter puts in its Home screen's own
 * header row. This web shell has no per-screen header, so the bell
 * lives in `AppShell`'s persistent mobile top bar instead (see
 * `AppShell.tsx`) — same destination, different, disclosed placement.
 */
const MOBILE_ITEMS = [
  { href: "/app", label: "Home", Icon: HomeTabIcon, exact: true },
  { href: "/app/applications", label: "Loans", Icon: ApplicationsIcon, exact: false },
  { href: "/app/documents", label: "Documents", Icon: DocumentsIcon, exact: false },
  { href: "/app/profile", label: "Profile", Icon: ProfileIcon, exact: false },
] as const;

function isActive(pathname: string, href: string, exact: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Two separate components sharing one item model — not one component that
 * internally toggles both, since `AppShell` nests the desktop nav inside a
 * `hidden md:flex` sidebar container. A single combined component would
 * have its mobile bottom-bar half hidden along with that container on
 * mobile (an ancestor's `display:none` hides fixed-position descendants
 * too), so each layout gets its own component instead.
 */
export function DesktopAppNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="App navigation" className="flex flex-col gap-1">
      {ITEMS.map(({ href, label, Icon, exact }) => {
        const active = isActive(pathname, href, exact);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3.5 py-2.5 text-[0.9375rem] font-medium transition-colors",
              active ? "bg-blue-500/10 text-blue-600" : "text-slate-600 hover:bg-ink/[0.045] hover:text-ink",
            )}
          >
            <Icon className="size-5 shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileAppNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="App navigation"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur
        pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4">
        {MOBILE_ITEMS.map(({ href, label, Icon, exact }) => {
          const active = isActive(pathname, href, exact);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 py-2.5 text-[0.6875rem] font-medium",
                active ? "text-blue-600" : "text-slate-400",
              )}
            >
              <Icon className="size-[22px]" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
