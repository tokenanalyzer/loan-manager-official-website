import { z } from "zod";
import {
  LOAN_APPLICATION_RULES,
  LOAN_CATEGORY_BOUNDS,
  PROPERTY_OWNERSHIP_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
} from "./constants";

/**
 * Client-side validation, mirroring the real `class-validator` decorators
 * on `UpdateCustomerProfileDto`/`CreateLoanApplicationDto` (main monorepo,
 * `apps/backend/src/**\/dto/*.ts`) field-for-field — same regexes, same
 * bounds. This exists only for immediate inline feedback; the backend
 * re-validates everything and is the real gate (see `lib/app/api-client.ts`).
 */

const indianMobile = z
  .string()
  .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number.");

const pan = z
  .string()
  .regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Enter a valid PAN (e.g. ABCDE1234F).");

const aadhaar = z.string().regex(/^[0-9]{12}$/, "Aadhaar must be exactly 12 digits.");

const pincode = z
  .string()
  .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit Indian PIN code.");

const bankAccountNumber = z
  .string()
  .regex(/^[0-9]{9,18}$/, "Bank account number must be 9–18 digits.");

const ifsc = z
  .string()
  .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC code (e.g. HDFC0001234).");

export const personalStepSchema = z.object({
  fullName: z.string().min(1, "Full name is required.").max(128),
  mobileNumber: indianMobile.optional(),
  dateOfBirth: z.string().min(1, "Date of birth is required."),
  gender: z.string().max(16).optional(),
  maritalStatus: z.string().max(24).optional(),
  fatherName: z.string().max(128).optional(),
  motherName: z.string().max(128).optional(),
  panNumber: pan.optional(),
  aadhaarNumber: aadhaar.optional(),
});

export const addressStepSchema = z.object({
  addressLine1: z.string().min(1, "Address is required.").max(255),
  addressLine2: z.string().max(255).optional(),
  city: z.string().min(1, "City is required.").max(128),
  state: z.string().min(1, "State is required.").max(128),
  postalCode: pincode,
  country: z.string().max(128).optional(),
  residenceType: z.string().max(24).optional(),
  yearsAtCurrentAddress: z.number().int().min(0).max(99).optional(),
  permanentAddress: z.string().max(255).optional(),
});

export const employmentStepSchema = z.object({
  employmentStatus: z.string().min(1, "Employment status is required.").max(64),
  companyName: z.string().max(255).optional(),
  designation: z.string().max(128).optional(),
  joiningDate: z.string().optional(),
  officeAddress: z.string().max(255).optional(),
  officePhone: indianMobile.optional(),
});

export const incomeStepSchema = z.object({
  monthlyIncome: z.number().positive("Monthly income must be greater than zero."),
  additionalIncome: z.number().min(0).optional(),
});

export const existingLoansStepSchema = z.object({
  currentMonthlyEmi: z.number().min(0).optional(),
  creditCardCount: z.number().int().min(0).max(50).optional(),
  creditCardOutstanding: z.number().min(0).optional(),
  existingLoansOutstanding: z.number().min(0).optional(),
  hasActiveExternalLoan: z.boolean().optional(),
  externalLoanLenderName: z.string().max(128).optional(),
  externalLoanOutstandingAmount: z.number().min(0).optional(),
  externalLoanAccountLast4: z.string().regex(/^[0-9]{4}$/, "Must be exactly 4 digits.").optional(),
});

export const propertyDetailsStepSchema = z.object({
  propertyType: z.enum(PROPERTY_TYPE_OPTIONS),
  propertyOwnership: z.enum(PROPERTY_OWNERSHIP_OPTIONS),
  propertyAddress: z.string().min(1, "Property address is required.").max(500),
  propertyValue: z.number().positive("Property value must be greater than zero."),
  hasExistingLoanOnProperty: z.boolean().optional(),
  existingLoanOutstandingAmount: z.number().min(0).optional(),
});

/** Bounds are category-specific when a category is known, else the global outer bounds. */
export function loanRequirementStepSchema(categoryId: string | null) {
  const bounds = (categoryId && LOAN_CATEGORY_BOUNDS[categoryId]) || null;
  const minAmount = bounds?.minAmount ?? LOAN_APPLICATION_RULES.MIN_REQUESTED_AMOUNT;
  const maxAmount = bounds?.maxAmount ?? LOAN_APPLICATION_RULES.MAX_REQUESTED_AMOUNT;
  const minTerm = bounds?.minTermMonths ?? LOAN_APPLICATION_RULES.MIN_TERM_MONTHS;
  const maxTerm = bounds?.maxTermMonths ?? LOAN_APPLICATION_RULES.MAX_TERM_MONTHS;

  return z.object({
    requestedAmount: z
      .number()
      .min(minAmount, `Amount must be at least ₹${minAmount.toLocaleString("en-IN")} for this loan type.`)
      .max(maxAmount, `Amount must be at most ₹${maxAmount.toLocaleString("en-IN")} for this loan type.`),
    requestedTermMonths: z
      .number()
      .int()
      .min(minTerm, `Term must be at least ${minTerm} months for this loan type.`)
      .max(maxTerm, `Term must be at most ${maxTerm} months for this loan type.`),
    purpose: z.string().max(255).optional(),
  });
}

export const nomineeStepSchema = z.object({
  nomineeName: z.string().min(1, "Nominee name is required.").max(128),
  nomineeRelationship: z.string().min(1, "Relationship is required.").max(64),
  nomineePhone: indianMobile,
});

export const referencesStepSchema = z.object({
  reference1Name: z.string().min(1, "Name is required.").max(128),
  reference1Phone: indianMobile,
  reference1Relationship: z.string().min(1, "Relationship is required.").max(64),
  reference2Name: z.string().min(1, "Name is required.").max(128),
  reference2Phone: indianMobile,
  reference2Relationship: z.string().min(1, "Relationship is required.").max(64),
});

export const bankDetailsSchema = z.object({
  bankAccountNumber: bankAccountNumber.optional(),
  bankIfscCode: ifsc.optional(),
  bankAccountHolderName: z.string().max(255).optional(),
});

/**
 * The Profile page's own validation scope — deliberately narrower than the
 * wizard step schemas above. Profile is a partial update of an existing
 * account, not a first-time application: only `fullName` is required and
 * every other field is format-checked (same regexes as the backend's
 * `@Matches` decorators) only when non-empty, matching the real Flutter
 * `ProfileEditScreen`'s own `TextFormField` validators exactly — it does
 * not enforce maxLength or numeric bounds client-side either, so this
 * doesn't invent stricter checks Flutter itself doesn't have.
 */
export const profileSchema = z.object({
  fullName: z.string().min(1, "Enter your full name."),
  mobileNumber: indianMobile.optional(),
  panNumber: pan.optional(),
  aadhaarNumber: aadhaar.optional(),
  postalCode: pincode.optional(),
  bankAccountNumber: bankAccountNumber.optional(),
  bankIfscCode: ifsc.optional(),
  nomineePhone: indianMobile.optional(),
  reference1Phone: indianMobile.optional(),
  reference2Phone: indianMobile.optional(),
  externalLoanAccountLast4: z.string().regex(/^[0-9]{4}$/, "Must be exactly 4 digits.").optional(),
});

