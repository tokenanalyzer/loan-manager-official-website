import { cn } from "@/lib/utils";
import type { CustomerDisplayStatus, DocumentVerificationStatus } from "@/lib/app/types";

/**
 * Lending-Authority Separation, Phase 4E — presentation-only tone by the
 * backend's `customerDisplayStatus.key`. This does NOT decide what the
 * status means (that's the backend's `composeCustomerStatusDisplay`,
 * rendered verbatim via `label` below) — it only picks a color. Falls
 * back to "neutral" for any key not listed here, so an unrecognized
 * future key degrades safely instead of erroring.
 */
const DISPLAY_STATUS_TONE: Record<string, "neutral" | "attention" | "verified" | "error"> = {
  // Layer 1 — actual lender outcome.
  lender_approved: "verified",
  lender_rejected: "error",
  // Layer 2 — explicit CustomerStatus.
  customer_pending: "neutral",
  customer_documents_required: "attention",
  customer_under_review: "neutral",
  customer_documents_under_review: "attention",
  customer_under_processing: "neutral",
  customer_ready_for_lender: "neutral",
  customer_submitted_to_lender: "neutral",
  customer_with_lender: "neutral",
  customer_action_required: "attention",
  // Layer 3 — neutral internal-status fallback.
  internal_submitted: "neutral",
  internal_under_review: "neutral",
  internal_query_raised: "attention",
  internal_processing: "neutral",
  internal_unable_to_process: "error",
  internal_withdrawn: "neutral",
};

const DOCUMENT_STATUS_LABEL: Record<DocumentVerificationStatus, string> = {
  pending: "Pending review",
  verified: "Verified",
  rejected: "Rejected",
  reupload_requested: "Re-upload requested",
};

const DOCUMENT_STATUS_TONE: Record<DocumentVerificationStatus, "neutral" | "attention" | "verified" | "error"> = {
  pending: "neutral",
  verified: "verified",
  rejected: "error",
  reupload_requested: "attention",
};

const TONE_CLASS: Record<"neutral" | "attention" | "verified" | "error", string> = {
  neutral: "bg-ink/[0.06] text-slate-600",
  attention: "bg-attention/10 text-attention",
  verified: "bg-verified/10 text-verified",
  error: "bg-error/10 text-error",
};

function Badge({ label, tone }: { label: string; tone: "neutral" | "attention" | "verified" | "error" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.75rem] font-medium leading-none",
        TONE_CLASS[tone],
      )}
    >
      {label}
    </span>
  );
}

/**
 * Renders the backend's server-computed `customerDisplayStatus` verbatim
 * — never a raw internal `status` mapping. See
 * `LoanApplicationEntity`/`composeCustomerStatusDisplay` in the main
 * `loan-manager` backend for why: Loan Manager's own internal review is
 * not the same fact as the external lender's decision, and this
 * component must not re-derive that distinction itself.
 */
export function ApplicationStatusBadge({ status }: { status: CustomerDisplayStatus }) {
  return <Badge label={status.label} tone={DISPLAY_STATUS_TONE[status.key] ?? "neutral"} />;
}

export function DocumentStatusBadge({ status }: { status: DocumentVerificationStatus }) {
  return <Badge label={DOCUMENT_STATUS_LABEL[status]} tone={DOCUMENT_STATUS_TONE[status]} />;
}
