"use client";

import { useParams } from "next/navigation";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { LoanApplication } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { ApplicationStatusBadge } from "@/components/app/StatusBadge";
import { StatedLimit } from "@/components/ui/StatedLimit";
import { LOAN_CATEGORIES } from "@/lib/app/constants";
import { isLoanAccountVisibleToCustomer } from "@/lib/app/loan-visibility";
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
        <ApplicationStatusBadge status={app.customerDisplayStatus} />
      </div>
      <p className="text-caption font-mono text-slate-400 mb-7">{app.caseNumber}</p>

      {app.waitingForCustomer && app.queryMessage && (
        <StatedLimit title="Action needed" lead="The reviewer has a query on your application." className="mb-6">
          {app.queryMessage}
        </StatedLimit>
      )}

      {/*
        Lending-Authority Separation, Phase 4E — gated on `rejectionReason`
        alone, not `app.status === "rejected"`: `rejectionReason` is set by
        both an internal rejection AND a real lender decline
        (`recordLenderDecision`, which never touches `status`), so gating
        on internal `status` could hide a genuine lender-decline reason.
        The title is the backend-composed label (`customerDisplayStatus`),
        so it reads "Unable to process" for an internal-only outcome and
        "Not approved by lender" once an actual lender decision exists —
        never a hardcoded claim decided here.
      */}
      {app.rejectionReason && (
        <StatedLimit title={app.customerDisplayStatus.label} tone="light" className="mb-6">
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

      {/*
        Phase 4G-3 — the Loan Account is shown only once the actual lender
        has approved (isLoanAccountVisibleToCustomer). A LoanEntity is
        created at Loan Manager's internal approval, long before any lender
        decision; `app.loan` existing is never on its own evidence of that.
        The backend also withholds `app.loan` from the customer response in
        that case (O2) — this is the second, defensive layer.
      */}
      {app.loan && isLoanAccountVisibleToCustomer(app) && (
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

      {/*
        Phase 3 — Lending-Authority Separation copy correction: removed the
        "Reviewed by {employee name}" line. Loan Manager is a facilitation
        platform, not the lender — showing a specific staff member's name
        next to what reads as an approval/rejection outcome implied that
        person made the lending decision. `app.reviewedByName` is still
        fetched by the API and unused here on purpose; not removed from the
        API contract, just no longer rendered.
      */}
    </div>
  );
}
