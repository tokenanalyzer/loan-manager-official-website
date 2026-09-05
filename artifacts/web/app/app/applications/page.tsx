"use client";

import Link from "next/link";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { LoanApplication } from "@/lib/app/types";
import { PageLoading, PageError, EmptyState } from "@/components/app/PageStates";
import { ApplicationStatusBadge } from "@/components/app/StatusBadge";
import { LOAN_CATEGORIES } from "@/lib/app/constants";
import { inr } from "@/lib/utils";

function categoryName(categoryId: string | null): string {
  return LOAN_CATEGORIES.find((c) => c.id === categoryId)?.name ?? "Loan";
}

export default function ApplicationsListPage() {
  const { ready } = useAuthGuard();
  const { data: applications, loading, error, refetch } = useApiQuery<LoanApplication[]>(
    ready ? "/v1/loan-applications" : null,
    [ready],
  );

  if (!ready) return <PageLoading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-h1 text-ink">Your applications</h1>
        <Link
          href="/app/applications/new"
          className="hidden sm:inline-flex rounded-md grad-signal text-white font-semibold px-5 py-2.5 text-[0.875rem]"
        >
          New application
        </Link>
      </div>

      {loading && <PageLoading />}
      {error && <PageError message={error} onRetry={refetch} />}
      {!loading && !error && (applications?.length ?? 0) === 0 && (
        <EmptyState
          title="No applications yet"
          body="Start your first loan application — it takes a few minutes."
          action={
            <Link
              href="/app/applications/new"
              className="inline-flex rounded-md grad-signal text-white font-semibold px-6 py-3 text-[0.9375rem]"
            >
              Apply for a loan
            </Link>
          }
        />
      )}
      {!loading && !error && applications && applications.length > 0 && (
        <ul className="flex flex-col gap-3">
          {applications
            .slice()
            .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
            .map((app) => (
              <li key={app.id}>
                <Link
                  href={`/app/applications/${app.id}`}
                  className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface p-4
                    hover:border-blue-500/30 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-caption font-mono text-slate-400 mb-0.5">{app.caseNumber}</p>
                    <p className="text-body font-medium text-ink truncate">
                      {categoryName(app.categoryId)} · {inr(Number(app.requestedAmount))}
                    </p>
                    <p className="text-caption text-slate-500 mt-0.5">
                      {new Date(app.submittedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <ApplicationStatusBadge status={app.customerDisplayStatus} />
                </Link>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
