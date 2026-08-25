"use client";

import Link from "next/link";
import { useAuth } from "@/lib/app/auth-context";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { LoanApplication, CustomerProfile } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { ApplicationStatusBadge } from "@/components/app/StatusBadge";
import { inr } from "@/lib/utils";
import { ApplicationsIcon, DocumentsIcon } from "@/components/app/icons";
import { LoanCategoryHero } from "@/components/app/LoanCategoryHero";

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

      <div className="grid grid-cols-2 gap-3 mb-8">
        <Link
          href="/app/applications/new"
          className="rounded-lg border border-line bg-surface p-5 hover:border-blue-500/30 hover:-translate-y-0.5
            transition-[transform,border-color] shadow-sm"
        >
          <ApplicationsIcon className="size-6 text-blue-500 mb-3" />
          <p className="text-body font-semibold text-ink">Apply for a loan</p>
          <p className="text-caption text-slate-600 mt-0.5">Start a new application</p>
        </Link>
        <Link
          href="/app/documents"
          className="rounded-lg border border-line bg-surface p-5 hover:border-blue-500/30 hover:-translate-y-0.5
            transition-[transform,border-color] shadow-sm"
        >
          <DocumentsIcon className="size-6 text-blue-500 mb-3" />
          <p className="text-body font-semibold text-ink">Documents</p>
          <p className="text-caption text-slate-600 mt-0.5">Upload or check status</p>
        </Link>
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
