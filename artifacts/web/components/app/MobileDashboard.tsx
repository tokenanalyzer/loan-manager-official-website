"use client";

import Link from "next/link";
import { LOAN_CATEGORIES } from "@/lib/app/constants";
import { isLoanAccountVisibleToCustomer } from "@/lib/app/loan-visibility";
import { inr } from "@/lib/utils";
import type { LoanApplication, CustomerProfile, UserProfile, KycStatus } from "@/lib/app/types";
import {
  CategoryPersonIcon,
  CategoryHomeIcon,
  CategoryBusinessIcon,
  CategoryEducationIcon,
  CategoryVehicleIcon,
  CategoryPropertyIcon,
  ApplicationsIcon,
  ProfileIcon,
} from "@/components/app/icons";

/**
 * Mobile-only Home composition — reproduces the Flutter APK's
 * `_DashboardContent` (`apps/customer-app/lib/features/home/
 * home_screen.dart`): avatar + greeting header, then (below, rendered
 * by the caller) the shared `LoanCategoryHero`, then a compact stat
 * row, then a horizontal-scrolling "Quick apply" row of loan
 * categories — same order Flutter uses.
 *
 * Deliberately built from data `app/app/page.tsx` already fetches
 * (applications, customerProfile, profile) — no new API calls, no new
 * business logic. Flutter's own stat row uses a computed "profile
 * strength" percentage the web backend doesn't expose here, so that
 * chip is replaced with the customer's actual KYC status instead of
 * inventing a scoring formula.
 */

const CATEGORY_ICON: Record<string, typeof CategoryPersonIcon> = {
  personal: CategoryPersonIcon,
  home: CategoryHomeIcon,
  business: CategoryBusinessIcon,
  education: CategoryEducationIcon,
  vehicle: CategoryVehicleIcon,
  lap: CategoryPropertyIcon,
};

/** Matches Flutter's `CategoryStyle._byId` colors verbatim (core/constants/category_style.dart). */
const CATEGORY_COLOR: Record<string, string> = {
  personal: "#4A4EB0",
  home: "#2563EB",
  business: "#7C3AED",
  education: "#0891B2",
  vehicle: "#EA580C",
  lap: "#15803D",
};

const KYC_LABEL: Record<KycStatus, string> = {
  not_submitted: "Not started",
  pending_review: "In review",
  verified: "Verified",
  rejected: "Action needed",
};

function initials(name: string | null | undefined): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase() || "?";
}

function greeting(fullName: string | null | undefined): string {
  const hour = new Date().getHours();
  const period = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
  const firstName = fullName?.trim().split(/\s+/)[0];
  return firstName ? `Good ${period}, ${firstName}` : `Good ${period}`;
}

export function MobileGreetingHeader({ profile }: { profile: UserProfile | null }) {
  return (
    <Link href="/app/profile" className="mb-5 flex items-center gap-3">
      {profile?.photoUrl ? (
        // External Google account photo; next/image would need this host
        // added to next.config.ts's image remotePatterns, out of scope here.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photoUrl}
          alt=""
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-[0.9375rem] font-semibold text-blue-600">
          {initials(profile?.fullName)}
        </span>
      )}
      <p className="text-h2 text-ink">{greeting(profile?.fullName)}</p>
    </Link>
  );
}

export function MobileStatRow({
  applications,
  active,
  customerProfile,
}: {
  applications: LoanApplication[];
  active: LoanApplication[];
  customerProfile: CustomerProfile | null;
}) {
  // Phase 4G-3 — the "Monthly EMI" stat counts only genuinely
  // lender-approved loans; an internally-approved LoanEntity is not a
  // real EMI commitment and its figure must not be shown to the customer.
  const totalMonthlyEmi = applications.reduce(
    (sum, a) => sum + (isLoanAccountVisibleToCustomer(a) ? (a.loan?.monthlyInstallment ?? 0) : 0),
    0,
  );
  const kycStatus = customerProfile?.kycStatus;

  return (
    <div className="mb-5 grid grid-cols-3 gap-2.5">
      <StatChip
        label="Profile"
        value={kycStatus ? KYC_LABEL[kycStatus] : "—"}
        Icon={ProfileIcon}
        href="/app/profile"
      />
      <StatChip
        label="Active loans"
        value={active.length > 0 ? String(active.length) : "None yet"}
        Icon={ApplicationsIcon}
        href={active.length > 0 ? "/app/applications" : "/app/applications/new"}
      />
      <StatChip
        label="Monthly EMI"
        value={totalMonthlyEmi > 0 ? inr(totalMonthlyEmi) : "—"}
        Icon={ApplicationsIcon}
        href="/app/applications"
      />
    </div>
  );
}

function StatChip({
  label,
  value,
  Icon,
  href,
}: {
  label: string;
  value: string;
  Icon: typeof ProfileIcon;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-line bg-surface px-3 py-3 shadow-sm transition-colors hover:border-blue-500/30"
    >
      <Icon className="size-[18px] text-blue-600" />
      <p className="mt-2 text-[0.6875rem] font-medium text-slate-500 truncate">{label}</p>
      <p className="mt-0.5 text-[0.9375rem] font-semibold text-ink truncate">{value}</p>
    </Link>
  );
}

export function MobileQuickApplyRow() {
  return (
    <div className="mb-6">
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-h3 text-ink">Quick apply</h2>
        <Link href="/app/applications/new" className="text-caption font-medium text-blue-600 hover:underline">
          All loans
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
        {LOAN_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICON[category.id] ?? CategoryPersonIcon;
          const color = CATEGORY_COLOR[category.id] ?? "#4A4EB0";
          return (
            <Link
              key={category.id}
              href={`/app/applications/new?categoryId=${category.id}`}
              className="flex w-[72px] shrink-0 flex-col items-center gap-2"
            >
              <span
                className="flex size-[52px] items-center justify-center rounded-full"
                style={{ backgroundColor: `${color}1F` }}
              >
                <Icon className="size-6" style={{ color }} />
              </span>
              <p className="text-center text-[0.75rem] font-medium text-ink leading-tight line-clamp-1">
                {category.name.replace(" Loan", "")}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
