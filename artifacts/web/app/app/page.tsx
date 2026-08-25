"use client";

import Link from "next/link";
import { useAuth } from "@/lib/app/auth-context";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { LoanApplication, CustomerProfile } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { ApplicationStatusBadge } from "@/components/app/StatusBadge";
import { inr } from "@/lib/utils";
import { PlusIcon, ApplicationsIcon, UploadIcon, ProfileIcon, NotificationsIcon } from "@/components/app/icons";
import { LoanCategoryHero } from "@/components/app/LoanCategoryHero";

/** Dashboard quick-actions row — badge colors mirror the reference dashboard's pastel icon circles. */
const QUICK_ACTIONS: Array<{
  href: string;
  label: string;
  description: string;
  Icon: typeof PlusIcon;
  badgeClass: string;
}> = [
  {
    href: "/app/applications/new",
    label: "New Application",
    description: "Apply for a new loan",
    Icon: PlusIcon,
    badgeClass: "bg-blue-100 text-blue-600",
  },
  {
    href: "/app/applications",
    label: "My Applications",
    description: "Track your loan status",
    Icon: ApplicationsIcon,
    badgeClass: "bg-emerald-100 text-emerald-600",
  },
  {
    href: "/app/documents",
    label: "Upload Documents",
    description: "Submit required documents",
    Icon: UploadIcon,
    badgeClass: "bg-amber-100 text-amber-600",
  },
  {
    href: "/app/profile",
    label: "Update Profile",
    description: "Manage your profile",
    Icon: ProfileIcon,
    badgeClass: "bg-purple-100 text-purple-600",
  },
  {
    href: "/app/notifications",
    label: "Notifications",
    description: "View all notifications",
    Icon: NotificationsIcon,
    badgeClass: "bg-pink-100 text-pink-600",
  },
];

export default function DashboardPage() {
  const { ready } = useAuthGuard();
  const { profile } = useAuth();
  const { data: applications, loading, error, refetch } = useApiQuery<LoanApplication[]>(
    ready ? "/v1/loan-applications" : null,
    [ready],
  );
  const { data: customerProfile } = useApiQuery<CustomerProfile>(ready ? "/v1/customers/me" : null, [ready]);

  if (!ready) return <PageLoading />;

  const active = (applications ?? []).filter((a) => a.status !== "rejected" && a.status !== "withdrawn");
  const firstName = profile?.fullName?.split(" ")[0];

  return (
    <div>
      <h1 className="text-h1 text-ink mb-1">{firstName ? `Hi, ${firstName}` : "Welcome"}</h1>
      <p className="text-body text-slate-600 mb-7">Here&apos;s where things stand with Loan Manager.</p>

      <LoanCategoryHero applications={applications ?? []} customerProfile={customerProfile ?? null} />

      <div className="grid grid-cols-2 gap-4 mb-10 sm:grid-cols-3 lg:grid-cols-5">
        {QUICK_ACTIONS.map(({ href, label, description, Icon, badgeClass }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-line bg-surface p-6 hover:border-blue-500/30 hover:-translate-y-0.5
              transition-[transform,border-color] shadow-sm"
          >
            <span className={`mb-4 flex size-14 items-center justify-center rounded-full ${badgeClass}`}>
              <Icon className="size-6" />
            </span>
            <p className="text-h3 font-semibold text-ink">{label}</p>
            <p className="text-body text-slate-600 mt-1">{description}</p>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-h3 text-ink">Your applications</h2>
        {applications && applications.length > 0 && (
          <Link href="/app/applications" className="text-caption font-medium text-blue-600 hover:underline">
            View all
          </Link>
        )}
      </div>

      {loading && <PageLoading />}
      {error && <PageError message={error} onRetry={refetch} />}
      {!loading && !error && active.length === 0 && (
        <div className="rounded-lg border border-dashed border-line p-8 text-center">
          <p className="text-body text-slate-600 mb-4">No active applications yet.</p>
          <Link
            href="/app/applications/new"
            className="inline-flex rounded-md grad-signal text-white font-semibold px-6 py-3 text-[0.9375rem]"
          >
            Apply for a loan
          </Link>
        </div>
      )}
      {!loading && !error && active.length > 0 && (
        <ul className="flex flex-col gap-3">
          {active.slice(0, 3).map((app) => (
            <li key={app.id}>
              <Link
                href={`/app/applications/${app.id}`}
                className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface p-4
                  hover:border-blue-500/30 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-caption font-mono text-slate-400 mb-0.5">{app.caseNumber}</p>
                  <p className="text-body font-medium text-ink truncate">{inr(Number(app.requestedAmount))}</p>
                </div>
                <ApplicationStatusBadge status={app.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
