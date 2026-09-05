import type { LoanApplication } from "./types";

/**
 * Lending-Authority Separation, Phase 4G-3 — a Customer Web user may see
 * an application's Loan Account / loan figures (loan number, principal,
 * interest rate, EMI) ONLY once the *actual lender* has approved.
 *
 * The single authority for that is the backend's composed
 * `customerDisplayStatus.key === "lender_approved"`. Never `app.status`,
 * never `loan.status`, never the mere existence of `app.loan`: a
 * `LoanEntity` is created at Loan Manager's internal approval, long
 * before any lender decision.
 *
 * Defense in depth — the backend also withholds `loan`/`loanId` from
 * customer responses for non-lender-approved applications (Phase 4G-3,
 * decision O2). This client-side guard is the second layer, and fails
 * closed if `customerDisplayStatus` is somehow absent.
 */
export function isLoanAccountVisibleToCustomer(
  app: Pick<LoanApplication, "customerDisplayStatus">,
): boolean {
  return app.customerDisplayStatus?.key === "lender_approved";
}
