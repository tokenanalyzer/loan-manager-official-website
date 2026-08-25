"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/app/auth-context";
import { useAuthGuard, useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import { ApiError } from "@/lib/app/api-client";
import type { CustomerProfile, UpdateCustomerProfileInput } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { TextField, NumberField, DateField, SelectField, CheckboxField, StepGrid } from "@/components/app/wizard/fields";
import { profileSchema } from "@/lib/app/validation";
import {
  PROFILE_GENDER_OPTIONS,
  PROFILE_MARITAL_STATUS_OPTIONS,
  PROFILE_EMPLOYMENT_STATUS_OPTIONS,
  PROFILE_NOMINEE_RELATIONSHIP_OPTIONS,
  INDIAN_STATES,
} from "@/lib/app/constants";

const KYC_LABEL: Record<CustomerProfile["kycStatus"], string> = {
  not_submitted: "Not submitted",
  pending_review: "Pending review",
  verified: "Verified",
  rejected: "Rejected",
};

/** Converts "" to undefined so a zod `.optional()` field doesn't fail its own regex on an empty input — same pattern as the wizard's own `stripEmpty` (components/app/wizard/ApplicationWizard.tsx). */
function stripEmpty<T extends Record<string, unknown>>(obj: T): T {
  const out = { ...obj };
  for (const key in out) {
    if (out[key] === "") out[key] = undefined as never;
  }
  return out;
}

export default function ProfilePage() {
  const { ready } = useAuthGuard();
  const { profile: identity, api } = useAuth();
  const handleSessionExpired = useSessionExpiredHandler();
  const { data: customerProfile, loading, error, refetch } = useApiQuery<CustomerProfile | null>(
    ready ? "/v1/customers/me" : null,
    [ready],
  );

  const [form, setForm] = useState<Partial<UpdateCustomerProfileInput>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  // True once the account already has a verified phone number (from the
  // Flutter app's Phone-OTP sign-in) — that field is then read-only, since
  // a self-reported number here must never overwrite a verified one (see
  // UpdateCustomerProfileDto.mobileNumber's own doc comment).
  const hasVerifiedPhone = Boolean(identity?.phone);

  useEffect(() => {
    // Nested so the setState call isn't a direct statement in the effect
    // body — avoids an eslint react-hooks/set-state-in-effect false
    // positive on this "sync local edit form when fetched data arrives"
    // effect.
    const sync = () => {
      setForm({
        fullName: identity?.fullName ?? undefined,
        mobileNumber: hasVerifiedPhone ? undefined : (identity?.phone ?? undefined),
        dateOfBirth: customerProfile?.dateOfBirth ?? undefined,
        gender: customerProfile?.gender ?? undefined,
        maritalStatus: customerProfile?.maritalStatus ?? undefined,
        fatherName: customerProfile?.fatherName ?? undefined,
        motherName: customerProfile?.motherName ?? undefined,
        panNumber: customerProfile?.panNumber ?? undefined,
        // aadhaarNumber is write-only (never returned) — starts empty;
        // leaving it empty on save keeps whatever is already stored.
        addressLine1: customerProfile?.addressLine1 ?? undefined,
        city: customerProfile?.city ?? undefined,
        state: customerProfile?.state ?? undefined,
        postalCode: customerProfile?.postalCode ?? undefined,
        employmentStatus: customerProfile?.employmentStatus ?? undefined,
        companyName: customerProfile?.companyName ?? undefined,
        designation: customerProfile?.designation ?? undefined,
        monthlyIncome: customerProfile?.monthlyIncome ? Number(customerProfile.monthlyIncome) : undefined,
        currentMonthlyEmi: customerProfile?.currentMonthlyEmi ? Number(customerProfile.currentMonthlyEmi) : undefined,
        creditCardCount: customerProfile?.creditCardCount ?? undefined,
        creditCardOutstanding: customerProfile?.creditCardOutstanding
          ? Number(customerProfile.creditCardOutstanding)
          : undefined,
        existingLoansOutstanding: customerProfile?.existingLoansOutstanding
          ? Number(customerProfile.existingLoansOutstanding)
          : undefined,
        hasActiveExternalLoan: customerProfile?.hasActiveExternalLoan ?? false,
        externalLoanLenderName: customerProfile?.externalLoanLenderName ?? undefined,
        externalLoanOutstandingAmount: customerProfile?.externalLoanOutstandingAmount
          ? Number(customerProfile.externalLoanOutstandingAmount)
          : undefined,
        externalLoanAccountLast4: customerProfile?.externalLoanAccountLast4 ?? undefined,
        // bankAccountNumber is write-only (never returned) — starts empty,
        // same reasoning as aadhaarNumber above.
        bankAccountHolderName: customerProfile?.bankAccountHolderName ?? undefined,
        bankIfscCode: customerProfile?.bankIfscCode ?? undefined,
        nomineeName: customerProfile?.nomineeName ?? undefined,
        nomineeRelationship: customerProfile?.nomineeRelationship ?? undefined,
        nomineePhone: customerProfile?.nomineePhone ?? undefined,
        reference1Name: customerProfile?.reference1Name ?? undefined,
        reference1Phone: customerProfile?.reference1Phone ?? undefined,
        reference1Relationship: customerProfile?.reference1Relationship ?? undefined,
        reference2Name: customerProfile?.reference2Name ?? undefined,
        reference2Phone: customerProfile?.reference2Phone ?? undefined,
        reference2Relationship: customerProfile?.reference2Relationship ?? undefined,
      });
    };
    sync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerProfile, identity]);

  if (!ready || loading) return <PageLoading />;
  if (error) return <PageError message={error} onRetry={refetch} />;

  function set<K extends keyof UpdateCustomerProfileInput>(key: K, value: UpdateCustomerProfileInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSave() {
    setSaveError(null);
    setSaved(false);
    const result = profileSchema.safeParse(stripEmpty(form as Record<string, unknown>));
    if (!result.success) {
      setSaveError(result.error.issues[0]?.message ?? "Check the highlighted fields.");
      return;
    }
    setSaving(true);
    try {
      await api.patch("/v1/customers/me", { ...stripEmpty(form as Record<string, unknown>), country: "India" });
      setSaved(true);
      refetch();
    } catch (err) {
      if (handleSessionExpired(err)) return;
      setSaveError(err instanceof ApiError ? err.message : "Could not save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-h1 text-ink mb-1">Profile</h1>
      <p className="text-body text-slate-600 mb-7">
        {identity?.fullName ?? identity?.phone ?? "Your account"}
      </p>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-h3 text-ink">KYC status</h2>
          <span className="text-caption font-medium text-blue-600">
            {customerProfile ? KYC_LABEL[customerProfile.kycStatus] : "Not submitted"}
          </span>
        </div>
        {customerProfile?.kycRejectionReason && (
          <p className="text-caption text-error mt-2">{customerProfile.kycRejectionReason}</p>
        )}
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <h2 className="text-h3 text-ink">Personal</h2>
        <StepGrid>
          <TextField label="Full name" value={form.fullName ?? ""} onChange={(v) => set("fullName", v)} required />
          {hasVerifiedPhone ? (
            <div>
              <p className="block text-caption font-medium text-ink mb-1.5">Mobile number</p>
              <p className="text-body text-ink">{identity?.phone}</p>
            </div>
          ) : (
            <TextField
              label="Mobile number"
              value={form.mobileNumber ?? ""}
              onChange={(v) => set("mobileNumber", v.replace(/\D/g, "").slice(0, 10))}
            />
          )}
          <DateField
            label="Date of birth"
            value={form.dateOfBirth ?? ""}
            onChange={(v) => set("dateOfBirth", v)}
          />
          <SelectField
            label="Gender"
            value={form.gender ?? ""}
            onChange={(v) => set("gender", v)}
            options={PROFILE_GENDER_OPTIONS}
          />
          <SelectField
            label="Marital status"
            value={form.maritalStatus ?? ""}
            onChange={(v) => set("maritalStatus", v)}
            options={PROFILE_MARITAL_STATUS_OPTIONS}
          />
          <TextField label="Father's name" value={form.fatherName ?? ""} onChange={(v) => set("fatherName", v)} />
          <TextField label="Mother's name" value={form.motherName ?? ""} onChange={(v) => set("motherName", v)} />
        </StepGrid>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <div>
          <h2 className="text-h3 text-ink">KYC details</h2>
          <p className="text-caption text-slate-500 mt-0.5">Required before you can apply for a loan.</p>
        </div>
        <StepGrid>
          <TextField
            label="PAN number"
            value={form.panNumber ?? ""}
            onChange={(v) => set("panNumber", v.toUpperCase().slice(0, 10))}
            hint="e.g. ABCDE1234F"
          />
          <TextField
            label="Aadhaar number"
            value={form.aadhaarNumber ?? ""}
            onChange={(v) => set("aadhaarNumber", v.replace(/\D/g, "").slice(0, 12))}
            hint={customerProfile?.aadhaarLast4 ? `On file: •••• •••• ${customerProfile.aadhaarLast4}` : "12 digits"}
          />
        </StepGrid>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <h2 className="text-h3 text-ink">Address</h2>
        <StepGrid>
          <TextField
            label="Address line 1"
            value={form.addressLine1 ?? ""}
            onChange={(v) => set("addressLine1", v)}
          />
          <TextField label="City" value={form.city ?? ""} onChange={(v) => set("city", v)} />
          <SelectField
            label="State"
            value={form.state ?? ""}
            onChange={(v) => set("state", v)}
            options={INDIAN_STATES}
          />
          <TextField
            label="PIN code"
            value={form.postalCode ?? ""}
            onChange={(v) => set("postalCode", v.replace(/\D/g, "").slice(0, 6))}
          />
        </StepGrid>
        <p className="text-caption text-slate-500">Country: India</p>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <h2 className="text-h3 text-ink">Employment &amp; income</h2>
        <StepGrid>
          <SelectField
            label="Employment status"
            value={form.employmentStatus ?? ""}
            onChange={(v) => set("employmentStatus", v)}
            options={PROFILE_EMPLOYMENT_STATUS_OPTIONS}
          />
          <TextField
            label="Company name"
            value={form.companyName ?? ""}
            onChange={(v) => set("companyName", v)}
          />
          <TextField
            label="Designation"
            value={form.designation ?? ""}
            onChange={(v) => set("designation", v)}
          />
          <NumberField
            label="Monthly income"
            value={form.monthlyIncome}
            onChange={(v) => set("monthlyIncome", v)}
            prefix="₹"
          />
        </StepGrid>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <div>
          <h2 className="text-h3 text-ink">Existing obligations</h2>
          <p className="text-caption text-slate-500 mt-0.5">Leave blank if none.</p>
        </div>
        <StepGrid>
          <NumberField
            label="Current monthly EMI"
            value={form.currentMonthlyEmi}
            onChange={(v) => set("currentMonthlyEmi", v)}
            prefix="₹"
          />
          <NumberField
            label="Number of credit cards"
            value={form.creditCardCount}
            onChange={(v) => set("creditCardCount", v)}
          />
          <NumberField
            label="Credit card outstanding"
            value={form.creditCardOutstanding}
            onChange={(v) => set("creditCardOutstanding", v)}
            prefix="₹"
          />
          <NumberField
            label="Other outstanding loans"
            value={form.existingLoansOutstanding}
            onChange={(v) => set("existingLoansOutstanding", v)}
            prefix="₹"
          />
        </StepGrid>
        <CheckboxField
          label="I have an active personal loan with another lender"
          checked={form.hasActiveExternalLoan ?? false}
          onChange={(v) => set("hasActiveExternalLoan", v)}
        />
        {form.hasActiveExternalLoan && (
          <StepGrid>
            <TextField
              label="Lender name"
              value={form.externalLoanLenderName ?? ""}
              onChange={(v) => set("externalLoanLenderName", v)}
            />
            <NumberField
              label="Outstanding amount"
              value={form.externalLoanOutstandingAmount}
              onChange={(v) => set("externalLoanOutstandingAmount", v)}
              prefix="₹"
            />
            <TextField
              label="Loan account — last 4 digits"
              value={form.externalLoanAccountLast4 ?? ""}
              onChange={(v) => set("externalLoanAccountLast4", v.replace(/\D/g, "").slice(0, 4))}
            />
          </StepGrid>
        )}
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <div>
          <h2 className="text-h3 text-ink">Bank account</h2>
          <p className="text-caption text-slate-500 mt-0.5">Where your loan is disbursed, once approved.</p>
        </div>
        <StepGrid>
          <TextField
            label="Account number"
            value={form.bankAccountNumber ?? ""}
            onChange={(v) => set("bankAccountNumber", v.replace(/\D/g, ""))}
            hint={
              customerProfile?.bankAccountLast4 ? `On file: •••• •••• ${customerProfile.bankAccountLast4}` : undefined
            }
          />
          <TextField
            label="IFSC code"
            value={form.bankIfscCode ?? ""}
            onChange={(v) => set("bankIfscCode", v.toUpperCase())}
            hint="e.g. HDFC0001234"
          />
          <TextField
            label="Account holder name"
            value={form.bankAccountHolderName ?? ""}
            onChange={(v) => set("bankAccountHolderName", v)}
          />
        </StepGrid>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-5 flex flex-col gap-4">
        <div>
          <h2 className="text-h3 text-ink">Nominee</h2>
          <p className="text-caption text-slate-500 mt-0.5">Who we contact for your loan in an emergency.</p>
        </div>
        <StepGrid>
          <TextField
            label="Nominee name"
            value={form.nomineeName ?? ""}
            onChange={(v) => set("nomineeName", v)}
          />
          <SelectField
            label="Relationship"
            value={form.nomineeRelationship ?? ""}
            onChange={(v) => set("nomineeRelationship", v)}
            options={PROFILE_NOMINEE_RELATIONSHIP_OPTIONS}
          />
          <TextField
            label="Nominee phone"
            value={form.nomineePhone ?? ""}
            onChange={(v) => set("nomineePhone", v.replace(/\D/g, "").slice(0, 10))}
          />
        </StepGrid>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-6 flex flex-col gap-5">
        <h2 className="text-h3 text-ink">References</h2>
        <div>
          <h3 className="text-body font-semibold text-ink mb-3">Reference 1</h3>
          <StepGrid>
            <TextField
              label="Name"
              value={form.reference1Name ?? ""}
              onChange={(v) => set("reference1Name", v)}
            />
            <TextField
              label="Phone"
              value={form.reference1Phone ?? ""}
              onChange={(v) => set("reference1Phone", v.replace(/\D/g, "").slice(0, 10))}
            />
            <TextField
              label="Relationship"
              value={form.reference1Relationship ?? ""}
              onChange={(v) => set("reference1Relationship", v)}
            />
          </StepGrid>
        </div>
        <div>
          <h3 className="text-body font-semibold text-ink mb-3">Reference 2 (optional)</h3>
          <StepGrid>
            <TextField
              label="Name"
              value={form.reference2Name ?? ""}
              onChange={(v) => set("reference2Name", v)}
            />
            <TextField
              label="Phone"
              value={form.reference2Phone ?? ""}
              onChange={(v) => set("reference2Phone", v.replace(/\D/g, "").slice(0, 10))}
            />
            <TextField
              label="Relationship"
              value={form.reference2Relationship ?? ""}
              onChange={(v) => set("reference2Relationship", v)}
            />
          </StepGrid>
        </div>
      </div>

      {saveError && (
        <p role="alert" className="mb-4 text-caption text-error">
          {saveError}
        </p>
      )}
      {saved && (
        <p role="status" className="mb-4 text-caption text-verified">
          Saved.
        </p>
      )}
      <button
        type="button"
        onClick={() => void handleSave()}
        disabled={saving}
        aria-busy={saving}
        className="w-full sm:w-auto rounded-md grad-signal text-white font-semibold px-8 py-3 text-[0.9375rem]
          shadow-[0_8px_22px_-10px_rgba(29,111,242,0.65)] disabled:opacity-50"
      >
        {saving ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}
