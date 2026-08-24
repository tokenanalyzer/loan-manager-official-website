"use client";

import { useMemo, useState } from "react";
import { WizardStep, stepsForCategory } from "./constants";

/**
 * Flat form state spanning every wizard step. Personal/address/employment/
 * income/existingLoans/nominee/references fields map 1:1 onto
 * `UpdateCustomerProfileInput` (`PATCH /v1/customers/me`); loanRequirement/
 * propertyDetails fields map onto `CreateLoanApplicationInput`
 * (`POST /v1/loan-applications`) — see `lib/app/types.ts` for both real
 * contracts. Two separate backend writes on submit, one flat form here —
 * same split the real Flutter wizard makes (see
 * `application_wizard_steps.dart`'s own doc comment).
 *
 * One deliberate divergence from Flutter: `bankAccountNumber` is not a
 * field here at all. Flutter's Income step collects the full account
 * number as part of the wizard payload; this web wizard only ever
 * collects `bankIfscCode`/`bankAccountHolderName`, via the Profile page
 * (app/app/profile/page.tsx — see `bankDetailsSchema` in validation.ts),
 * never the wizard. That is a deliberate safer-default choice (less raw
 * bank PII moving through a brand-new, less-audited surface), not an
 * oversight — matching Flutter here is an explicit follow-up/product
 * decision, not an automatic fix.
 */
export interface WizardFormData {
  // personal
  fullName: string;
  mobileNumber: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  fatherName: string;
  motherName: string;
  panNumber: string;
  aadhaarNumber: string;
  // address
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  residenceType: string;
  yearsAtCurrentAddress: number | undefined;
  permanentAddress: string;
  // employment
  employmentStatus: string;
  companyName: string;
  designation: string;
  joiningDate: string;
  officeAddress: string;
  officePhone: string;
  // income
  monthlyIncome: number | undefined;
  additionalIncome: number | undefined;
  // existing loans
  currentMonthlyEmi: number | undefined;
  creditCardCount: number | undefined;
  creditCardOutstanding: number | undefined;
  existingLoansOutstanding: number | undefined;
  hasActiveExternalLoan: boolean;
  externalLoanLenderName: string;
  externalLoanOutstandingAmount: number | undefined;
  externalLoanAccountLast4: string;
  // property (LAP only)
  propertyType: string;
  propertyOwnership: string;
  propertyAddress: string;
  propertyValue: number | undefined;
  hasExistingLoanOnProperty: boolean;
  existingLoanOutstandingAmount: number | undefined;
  // loan requirement
  requestedAmount: number | undefined;
  requestedTermMonths: number | undefined;
  purpose: string;
  // nominee
  nomineeName: string;
  nomineeRelationship: string;
  nomineePhone: string;
  // references
  reference1Name: string;
  reference1Phone: string;
  reference1Relationship: string;
  reference2Name: string;
  reference2Phone: string;
  reference2Relationship: string;
}

export const EMPTY_WIZARD_FORM: WizardFormData = {
  fullName: "",
  mobileNumber: "",
  dateOfBirth: "",
  gender: "",
  maritalStatus: "",
  fatherName: "",
  motherName: "",
  panNumber: "",
  aadhaarNumber: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  residenceType: "",
  yearsAtCurrentAddress: undefined,
  permanentAddress: "",
  employmentStatus: "",
  companyName: "",
  designation: "",
  joiningDate: "",
  officeAddress: "",
  officePhone: "",
  monthlyIncome: undefined,
  additionalIncome: undefined,
  currentMonthlyEmi: undefined,
  creditCardCount: undefined,
  creditCardOutstanding: undefined,
  existingLoansOutstanding: undefined,
  hasActiveExternalLoan: false,
  externalLoanLenderName: "",
  externalLoanOutstandingAmount: undefined,
  externalLoanAccountLast4: "",
  propertyType: "",
  propertyOwnership: "",
  propertyAddress: "",
  propertyValue: undefined,
  hasExistingLoanOnProperty: false,
  existingLoanOutstandingAmount: undefined,
  requestedAmount: undefined,
  requestedTermMonths: undefined,
  purpose: "",
  nomineeName: "",
  nomineeRelationship: "",
  nomineePhone: "",
  reference1Name: "",
  reference1Phone: "",
  reference1Relationship: "",
  reference2Name: "",
  reference2Phone: "",
  reference2Relationship: "",
};

export function useApplicationWizard(categoryId: string) {
  const steps = useMemo(() => stepsForCategory(categoryId), [categoryId]);
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<WizardFormData>(EMPTY_WIZARD_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const currentStep = steps[stepIndex]!;
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === steps.length - 1;

  function update<K extends keyof WizardFormData>(key: K, value: WizardFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function next() {
    if (!isLastStep) setStepIndex((i) => i + 1);
  }
  function back() {
    if (!isFirstStep) setStepIndex((i) => i - 1);
  }
  function goToStep(step: WizardStep) {
    const idx = steps.indexOf(step);
    if (idx >= 0) setStepIndex(idx);
  }

  return {
    steps,
    stepIndex,
    currentStep,
    isFirstStep,
    isLastStep,
    form,
    update,
    errors,
    setErrors,
    next,
    back,
    goToStep,
  };
}

export type ApplicationWizardController = ReturnType<typeof useApplicationWizard>;
