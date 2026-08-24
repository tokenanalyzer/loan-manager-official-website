import { cn } from "@/lib/utils";
import type { LoanApplicationStatus, DocumentVerificationStatus } from "@/lib/app/types";

const APPLICATION_STATUS_LABEL: Record<LoanApplicationStatus, string> = {
  submitted: "Submitted",
  under_review: "Under review",
  query_raised: "Query raised",
  approved: "Approved",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

const APPLICATION_STATUS_TONE: Record<LoanApplicationStatus, "neutral" | "attention" | "verified" | "error"> = {
  submitted: "neutral",
  under_review: "neutral",
  query_raised: "attention",
  approved: "verified",
  rejected: "error",
  withdrawn: "neutral",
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

export function ApplicationStatusBadge({ status }: { status: LoanApplicationStatus }) {
  return <Badge label={APPLICATION_STATUS_LABEL[status]} tone={APPLICATION_STATUS_TONE[status]} />;
}

export function DocumentStatusBadge({ status }: { status: DocumentVerificationStatus }) {
  return <Badge label={DOCUMENT_STATUS_LABEL[status]} tone={DOCUMENT_STATUS_TONE[status]} />;
}
