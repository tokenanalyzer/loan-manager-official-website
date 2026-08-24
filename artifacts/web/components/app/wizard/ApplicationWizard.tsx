"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { z } from "zod";
import { useAuth } from "@/lib/app/auth-context";
import { useApplicationWizard, type WizardFormData } from "@/lib/app/wizard-state";
import { WizardStep, WIZARD_STEP_LABEL } from "@/lib/app/constants";
import {
  personalStepSchema,
  addressStepSchema,
  employmentStepSchema,
  incomeStepSchema,
  existingLoansStepSchema,
  propertyDetailsStepSchema,
  loanRequirementStepSchema,
  nomineeStepSchema,
  referencesStepSchema,
} from "@/lib/app/validation";
import type { CreateLoanApplicationInput, UpdateCustomerProfileInput, LoanApplication } from "@/lib/app/types";
import { ApiError } from "@/lib/app/api-client";
import { useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { ChevronLeftIcon } from "@/components/app/icons";
import {
  PersonalStep,
  AddressStep,
  EmploymentStep,
  IncomeStep,
  ExistingLoansStep,
  PropertyDetailsStep,
  LoanRequirementStep,
  NomineeStep,
  ReferencesStep,
  DocumentsStep,
  ReviewStep,
} from "./steps";

/** Converts "" to undefined so a zod `.optional()` string field doesn't fail its own regex on an empty input. */
function stripEmpty<T extends Record<string, unknown>>(obj: T): T {
  const out = { ...obj };
  for (const key in out) {
    if (out[key] === "") out[key] = undefined as never;
  }
  return out;
}

function schemaForStep(step: WizardStep, categoryId: string): z.ZodTypeAny | null {
  switch (step) {
    case WizardStep.Personal:
      return personalStepSchema;
    case WizardStep.Address:
      return addressStepSchema;
    case WizardStep.Employment:
      return employmentStepSchema;
    case WizardStep.Income:
      return incomeStepSchema;
    case WizardStep.ExistingLoans:
      return existingLoansStepSchema;
    case WizardStep.PropertyDetails:
      return propertyDetailsStepSchema;
    case WizardStep.LoanRequirement:
      return loanRequirementStepSchema(categoryId);
    case WizardStep.Nominee:
      return nomineeStepSchema;
    case WizardStep.References:
      return referencesStepSchema;
    default:
      return null;
  }
}

function buildProfilePayload(form: WizardFormData): UpdateCustomerProfileInput {
  return stripEmpty({
    fullName: form.fullName || undefined,
    mobileNumber: form.mobileNumber || undefined,
    dateOfBirth: form.dateOfBirth || undefined,
    gender: form.gender || undefined,
    maritalStatus: form.maritalStatus || undefined,
    fatherName: form.fatherName || undefined,
    motherName: form.motherName || undefined,
    panNumber: form.panNumber || undefined,
    aadhaarNumber: form.aadhaarNumber || undefined,
    addressLine1: form.addressLine1 || undefined,
    addressLine2: form.addressLine2 || undefined,
    city: form.city || undefined,
    state: form.state || undefined,
    postalCode: form.postalCode || undefined,
    country: form.country || undefined,
    residenceType: form.residenceType || undefined,
    yearsAtCurrentAddress: form.yearsAtCurrentAddress,
    permanentAddress: form.permanentAddress || undefined,
    employmentStatus: form.employmentStatus || undefined,
    companyName: form.companyName || undefined,
    designation: form.designation || undefined,
    joiningDate: form.joiningDate || undefined,
    officeAddress: form.officeAddress || undefined,
    officePhone: form.officePhone || undefined,
    monthlyIncome: form.monthlyIncome,
    additionalIncome: form.additionalIncome,
    currentMonthlyEmi: form.currentMonthlyEmi,
    creditCardCount: form.creditCardCount,
    creditCardOutstanding: form.creditCardOutstanding,
    existingLoansOutstanding: form.existingLoansOutstanding,
    hasActiveExternalLoan: form.hasActiveExternalLoan || undefined,
    externalLoanLenderName: form.externalLoanLenderName || undefined,
    externalLoanOutstandingAmount: form.externalLoanOutstandingAmount,
    externalLoanAccountLast4: form.externalLoanAccountLast4 || undefined,
    nomineeName: form.nomineeName || undefined,
    nomineeRelationship: form.nomineeRelationship || undefined,
    nomineePhone: form.nomineePhone || undefined,
    reference1Name: form.reference1Name || undefined,
    reference1Phone: form.reference1Phone || undefined,
    reference1Relationship: form.reference1Relationship || undefined,
    reference2Name: form.reference2Name || undefined,
    reference2Phone: form.reference2Phone || undefined,
    reference2Relationship: form.reference2Relationship || undefined,
  });
}

function buildApplicationPayload(form: WizardFormData, categoryId: string): CreateLoanApplicationInput {
  const base: CreateLoanApplicationInput = {
    requestedAmount: form.requestedAmount!,
    requestedTermMonths: form.requestedTermMonths!,
    purpose: form.purpose || undefined,
    categoryId,
  };
  if (categoryId === "lap") {
    return {
      ...base,
      propertyType: form.propertyType || undefined,
      propertyOwnership: form.propertyOwnership || undefined,
      propertyAddress: form.propertyAddress || undefined,
      propertyValue: form.propertyValue,
      hasExistingLoanOnProperty: form.hasExistingLoanOnProperty,
      existingLoanOutstandingAmount: form.existingLoanOutstandingAmount,
    };
  }
  return base;
}

export function ApplicationWizard({ categoryId }: { categoryId: string }) {
  const controller = useApplicationWizard(categoryId);
  const { steps, stepIndex, currentStep, isFirstStep, isLastStep, form, errors, setErrors, next, back } = controller;
  const { api } = useAuth();
  const handleSessionExpired = useSessionExpiredHandler();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [docsReady, setDocsReady] = useState(false);

  const blockedOnDocuments = currentStep === WizardStep.Documents && !docsReady;

  function validateAndAdvance() {
    if (blockedOnDocuments) return;
    const schema = schemaForStep(currentStep, categoryId);
    if (!schema) {
      next();
      return;
    }
    const result = schema.safeParse(stripEmpty(form as unknown as Record<string, unknown>));
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    next();
  }

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await api.patch("/v1/customers/me", buildProfilePayload(form));
      const application = await api.post<LoanApplication>(
        "/v1/loan-applications",
        buildApplicationPayload(form, categoryId),
      );
      router.push(`/app/applications/${application.id}`);
    } catch (err) {
      if (handleSessionExpired(err)) return;
      setSubmitError(err instanceof ApiError ? err.message : "Could not submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-caption font-mono uppercase tracking-[0.1em] text-slate-500">
          Step {stepIndex + 1} of {steps.length}
        </p>
        <p className="text-caption text-slate-500">{WIZARD_STEP_LABEL[currentStep]}</p>
      </div>
      <div className="h-1.5 rounded-full bg-line mb-7 overflow-hidden">
        <div className="h-full grad-signal transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <h1 className="text-h2 text-ink mb-6">{WIZARD_STEP_LABEL[currentStep]}</h1>

      {currentStep === WizardStep.Personal && <PersonalStep controller={controller} />}
      {currentStep === WizardStep.Address && <AddressStep controller={controller} />}
      {currentStep === WizardStep.Employment && <EmploymentStep controller={controller} />}
      {currentStep === WizardStep.Income && <IncomeStep controller={controller} />}
      {currentStep === WizardStep.ExistingLoans && <ExistingLoansStep controller={controller} />}
      {currentStep === WizardStep.PropertyDetails && <PropertyDetailsStep controller={controller} />}
      {currentStep === WizardStep.LoanRequirement && (
        <LoanRequirementStep controller={controller} categoryId={categoryId} />
      )}
      {currentStep === WizardStep.Nominee && <NomineeStep controller={controller} />}
      {currentStep === WizardStep.References && <ReferencesStep controller={controller} />}
      {currentStep === WizardStep.Documents && (
        <DocumentsStep categoryId={categoryId} onReadyChange={setDocsReady} />
      )}
      {currentStep === WizardStep.Review && <ReviewStep controller={controller} categoryId={categoryId} />}

      {blockedOnDocuments && (
        <p role="alert" className="mt-4 text-caption text-error">
          Upload all required documents to continue.
        </p>
      )}

      {submitError && (
        <p role="alert" className="mt-6 text-caption text-error">
          {submitError}
        </p>
      )}

      <div className="mt-8 flex items-center gap-3">
        {!isFirstStep && (
          <button
            type="button"
            onClick={back}
            className="flex items-center gap-1 rounded-md border border-line bg-surface px-5 py-3 text-[0.9375rem]
              font-medium text-ink hover:border-ink/30"
          >
            <ChevronLeftIcon className="size-4" />
            Back
          </button>
        )}
        {isLastStep ? (
          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={submitting}
            aria-busy={submitting}
            className="flex-1 rounded-md grad-signal text-white font-semibold py-3 text-[0.9375rem]
              shadow-[0_8px_22px_-10px_rgba(29,111,242,0.65)] disabled:opacity-50"
          >
            {submitting ? "Submitting…" : "Submit application"}
          </button>
        ) : (
          <button
            type="button"
            onClick={validateAndAdvance}
            disabled={blockedOnDocuments}
            className="flex-1 rounded-md grad-signal text-white font-semibold py-3 text-[0.9375rem]
              shadow-[0_8px_22px_-10px_rgba(29,111,242,0.65)] disabled:opacity-50"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
