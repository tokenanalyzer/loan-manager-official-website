"use client";

import { useParams } from "next/navigation";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { LoanApplication } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { ApplicationStatusBadge } from "@/components/app/StatusBadge";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { LOAN_CATEGORIES } from "@/lib/app/constants";
import { inr } from "@/lib/utils";

function categoryName(categoryId: string | null): string {
  return LOAN_CATEGORIES.find((c) => c.id === categoryId)?.name ?? "Loan";
}

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-caption text-slate-500">{label}</p>
      <p className="text-body text-ink">{value}</p>
    </div>
  );
}

export default function ApplicationDetailPage() {
  const { ready } = useAuthGuard();
  const params = useParams<{ id: string }>();
  const { data: app, loading, error, refetch } = useApiQuery<LoanApplication>(
    ready ? `/v1/loan-applications/${params.id}` : null,
    [ready, params.id],
  );

  if (!ready || loading) return <PageLoading />;
  if (error) return <PageError message={error} onRetry={refetch} />;
  if (!app) return null;

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-1">
        <h1 className="text-h1 text-ink">{categoryName(app.categoryId)}</h1>
        <ApplicationStatusBadge status={app.status} />
      </div>
      <p className="text-caption font-mono text-slate-400 mb-7">{app.caseNumber}</p>

      {app.waitingForCustomer && app.queryMessage && (
        <StatedLimit title="Action needed" lead="The reviewer has a query on your application." className="mb-6">
          {app.queryMessage}
        </StatedLimit>
      )}

      {app.status === "rejected" && app.rejectionReason && (
        <StatedLimit title="Application not approved" tone="light" className="mb-6">
          {app.rejectionReason}
        </StatedLimit>
      )}

      <div className="rounded-lg border border-line bg-surface p-5 mb-5">
        <h2 className="text-h3 text-ink mb-4">Loan details</h2>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Requested amount" value={inr(Number(app.requestedAmount))} />
          <Field label="Requested term" value={`${app.requestedTermMonths} months`} />
          <Field label="Purpose" value={app.purpose} />
          <Field
            label="Submitted"
            value={new Date(app.submittedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          />
        </div>
      </div>

      {app.categoryId === "lap" && (
        <div className="rounded-lg border border-line bg-surface p-5 mb-5">
          <h2 className="text-h3 text-ink mb-4">Property details</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Property type" value={app.propertyType} />
            <Field label="Ownership" value={app.propertyOwnership} />
            <Field label="Address" value={app.propertyAddress} />
            <Field label="Estimated value" value={app.propertyValue ? inr(Number(app.propertyValue)) : null} />
          </div>
        </div>
      )}

      {app.loan && (
        <div className="rounded-lg border border-line bg-surface p-5 mb-5">
          <h2 className="text-h3 text-ink mb-4">Loan account</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Loan number" value={app.loan.loanNumber} />
            <Field label="Principal" value={inr(Number(app.loan.principalAmount))} />
            <Field label="Interest rate" value={`${app.loan.interestRate}%`} />
            <Field label="Monthly instalment" value={inr(app.loan.monthlyInstallment)} />
          </div>
        </div>
      )}

      {app.reviewedByName && (
        <p className="text-caption text-slate-500">Reviewed by {app.reviewedByName}</p>
      )}
    </div>
  );
}
