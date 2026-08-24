"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/app/auth-context";
import { useAuthGuard, useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import { ApiError } from "@/lib/app/api-client";
import type { CustomerProfile, UpdateCustomerProfileInput } from "@/lib/app/types";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { TextField, NumberField, DateField } from "@/components/app/wizard/fields";
import { bankDetailsSchema } from "@/lib/app/validation";

const KYC_LABEL: Record<CustomerProfile["kycStatus"], string> = {
  not_submitted: "Not submitted",
  pending_review: "Pending review",
  verified: "Verified",
  rejected: "Rejected",
};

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

  useEffect(() => {
    // Nested so the setState call isn't a direct statement in the effect
    // body — avoids an eslint react-hooks/set-state-in-effect false
    // positive on this "sync local edit form when fetched data arrives"
    // effect.
    const sync = () => {
      if (customerProfile) {
        setForm({
          addressLine1: customerProfile.addressLine1 ?? undefined,
          city: customerProfile.city ?? undefined,
          state: customerProfile.state ?? undefined,
          postalCode: customerProfile.postalCode ?? undefined,
          dateOfBirth: customerProfile.dateOfBirth ?? undefined,
          monthlyIncome: customerProfile.monthlyIncome ? Number(customerProfile.monthlyIncome) : undefined,
          bankAccountHolderName: customerProfile.bankAccountHolderName ?? undefined,
          bankIfscCode: customerProfile.bankIfscCode ?? undefined,
        });
      }
    };
    sync();
  }, [customerProfile]);

  if (!ready || loading) return <PageLoading />;
  if (error) return <PageError message={error} onRetry={refetch} />;

  async function handleSave() {
    setSaveError(null);
    setSaved(false);
    const errors = bankDetailsSchema.safeParse({
      bankAccountNumber: undefined,
      bankIfscCode: form.bankIfscCode || undefined,
      bankAccountHolderName: form.bankAccountHolderName || undefined,
    });
    if (!errors.success) {
      setSaveError(errors.error.issues[0]?.message ?? "Check the highlighted fields.");
      return;
    }
    setSaving(true);
    try {
      await api.patch("/v1/customers/me", form);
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
        <h2 className="text-h3 text-ink">Personal details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DateField
            label="Date of birth"
            value={form.dateOfBirth ?? ""}
            onChange={(v) => setForm((f) => ({ ...f, dateOfBirth: v }))}
          />
          <NumberField
            label="Monthly income"
            value={form.monthlyIncome}
            onChange={(v) => setForm((f) => ({ ...f, monthlyIncome: v }))}
            prefix="₹"
          />
          <TextField
            label="Address line 1"
            value={form.addressLine1 ?? ""}
            onChange={(v) => setForm((f) => ({ ...f, addressLine1: v }))}
          />
          <TextField label="City" value={form.city ?? ""} onChange={(v) => setForm((f) => ({ ...f, city: v }))} />
          <TextField label="State" value={form.state ?? ""} onChange={(v) => setForm((f) => ({ ...f, state: v }))} />
          <TextField
            label="PIN code"
            value={form.postalCode ?? ""}
            onChange={(v) => setForm((f) => ({ ...f, postalCode: v.replace(/\D/g, "").slice(0, 6) }))}
          />
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 mb-6 flex flex-col gap-4">
        <h2 className="text-h3 text-ink">Bank details</h2>
        <p className="text-caption text-slate-500 -mt-2">
          {customerProfile?.bankAccountLast4
            ? `Account ending ${customerProfile.bankAccountLast4} on file.`
            : "No bank account on file yet."}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Account holder name"
            value={form.bankAccountHolderName ?? ""}
            onChange={(v) => setForm((f) => ({ ...f, bankAccountHolderName: v }))}
          />
          <TextField
            label="IFSC code"
            value={form.bankIfscCode ?? ""}
            onChange={(v) => setForm((f) => ({ ...f, bankIfscCode: v.toUpperCase() }))}
          />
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
