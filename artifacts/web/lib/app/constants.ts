/**
 * Business constants mirrored, by hand, from the real backend
 * (`apps/backend/src/loan-applications/loan-application.constants.ts`)
 * and the real Flutter Customer App
 * (`apps/customer-app/lib/core/constants/application_wizard_steps.dart`)
 * in the main `loan-manager` monorepo — read-only reference, nothing
 * guessed. The backend is the real gate (see `lib/app/validation.ts`);
 * this duplication exists only for immediate client-side feedback, the
 * same intentional-for-now duplication the backend's own source comment
 * already accepts between itself and the Flutter shared package.
 */

export const LOAN_APPLICATION_RULES = {
  MIN_REQUESTED_AMOUNT: 10_000,
  MAX_REQUESTED_AMOUNT: 5_00_00_000,
  MIN_TERM_MONTHS: 3,
  MAX_TERM_MONTHS: 360,
} as const;

export interface LoanCategoryBounds {
  minAmount: number;
  maxAmount: number;
  minTermMonths: number;
  maxTermMonths: number;
  processingFeePercent: number;
  /**
   * Indicative annual interest rate range (%) — mirrors
   * `LoanCategory.indicativeRateMin/Max` in the Flutter shared package
   * (`packages/shared-flutter/lib/src/models/loan_category.dart`). Added
   * for the Home dashboard's loan-category hero carousel eligibility
   * estimate (see `components/app/LoanCategoryHero.tsx`) — the wizard's
   * own live EMI preview doesn't need these, only the dashboard's
   * per-category "eligible up to" figure does.
   */
  indicativeRateMin: number;
  indicativeRateMax: number;
}

export const LOAN_REQUEST_TYPES = ["FRESH_LOAN", "TOP_UP", "BALANCE_TRANSFER", "BT_TOPUP", "BT_FRESH"] as const;

export const LOAN_CATEGORY_BOUNDS: Record<string, LoanCategoryBounds> = {
  personal: { minAmount: 25_000, maxAmount: 15_00_000, minTermMonths: 6, maxTermMonths: 60, processingFeePercent: 0.02, indicativeRateMin: 10.5, indicativeRateMax: 24 },
  home: { minAmount: 5_00_000, maxAmount: 5_00_00_000, minTermMonths: 60, maxTermMonths: 360, processingFeePercent: 0.005, indicativeRateMin: 8.0, indicativeRateMax: 10.5 },
  business: { minAmount: 1_00_000, maxAmount: 50_00_000, minTermMonths: 12, maxTermMonths: 60, processingFeePercent: 0.02, indicativeRateMin: 11, indicativeRateMax: 20 },
  education: { minAmount: 25_000, maxAmount: 40_00_000, minTermMonths: 12, maxTermMonths: 120, processingFeePercent: 0.01, indicativeRateMin: 8, indicativeRateMax: 13 },
  vehicle: { minAmount: 50_000, maxAmount: 25_00_000, minTermMonths: 12, maxTermMonths: 84, processingFeePercent: 0.01, indicativeRateMin: 8.5, indicativeRateMax: 14 },
  lap: { minAmount: 5_00_000, maxAmount: 2_00_00_000, minTermMonths: 24, maxTermMonths: 180, processingFeePercent: 0.01, indicativeRateMin: 9.5, indicativeRateMax: 13.5 },
};

export const PROPERTY_TYPE_OPTIONS = ["Residential", "Commercial", "Industrial", "Land/Plot"] as const;
export const PROPERTY_OWNERSHIP_OPTIONS = ["Self-owned", "Joint ownership", "Family property", "Other"] as const;

/**
 * Not a backend contract — a display list for the category picker, keyed
 * by the real `categoryId` values above. `description` mirrors
 * `LoanCategory.description` in the Flutter shared package verbatim —
 * used by the wizard's category picker cards and (new) the dashboard's
 * hero carousel, so both surfaces show the same copy Flutter does.
 */
export const LOAN_CATEGORIES = [
  {
    id: "personal",
    name: "Personal Loan",
    description: "For everyday needs — from a medical emergency to a wedding or family expense.",
  },
  {
    id: "home",
    name: "Home Loan",
    description: "Buy, build, or renovate a home with a long-tenure, lower-rate secured loan.",
  },
  {
    id: "business",
    name: "Business Loan",
    description: "Working capital or equipment financing for your business.",
  },
  {
    id: "education",
    name: "Education Loan",
    description: "Cover tuition, hostel, or other costs for study in India or abroad.",
  },
  {
    id: "vehicle",
    name: "Vehicle Loan",
    description: "Finance a new or used car or two-wheeler with a structured repayment plan.",
  },
  {
    id: "lap",
    name: "Loan Against Property",
    description: "Unlock funds against your residential or commercial property, without selling it.",
  },
] as const;

export type LoanCategoryId = (typeof LOAN_CATEGORIES)[number]["id"];

/**
 * Per-category diagonal brand gradient (3-stop) — copied verbatim from
 * the Flutter app's `_gradientByCategory` in
 * `apps/customer-app/lib/core/widgets/premium_loan_card.dart`. Backs the
 * Home dashboard's loan-category hero carousel card art.
 */
export const CATEGORY_GRADIENTS: Record<string, readonly [string, string, string]> = {
  home: ["#0B1E45", "#1D4ED8", "#60A5FA"],
  vehicle: ["#431407", "#C2410C", "#FB923C"],
  personal: ["#1B1B45", "#3730A3", "#6366F1"],
  business: ["#2E1065", "#7C3AED", "#A78BFA"],
  education: ["#083344", "#0891B2", "#67E8F9"],
  lap: ["#052E1C", "#15803D", "#4ADE80"],
};

/**
 * Wizard step plan — mirrors `stepsForCategory()` in the real Flutter app
 * exactly (same per-category step lists, same reasoning: vehicle is
 * asset-backed/fast-turnaround so it skips existing-loans/references;
 * education applicants typically have no prior credit history so it
 * skips existing-loans; personal/home/business/LAP get the full plan;
 * LAP adds its own propertyDetails step).
 */
export enum WizardStep {
  Personal = "personal",
  Address = "address",
  Employment = "employment",
  Income = "income",
  ExistingLoans = "existingLoans",
  PropertyDetails = "propertyDetails",
  LoanRequirement = "loanRequirement",
  Nominee = "nominee",
  References = "references",
  Documents = "documents",
  Review = "review",
}

export const WIZARD_STEP_LABEL: Record<WizardStep, string> = {
  [WizardStep.Personal]: "Personal",
  [WizardStep.Address]: "Address",
  [WizardStep.Employment]: "Employment",
  [WizardStep.Income]: "Income",
  [WizardStep.ExistingLoans]: "Existing loans",
  [WizardStep.PropertyDetails]: "Property",
  [WizardStep.LoanRequirement]: "Loan",
  [WizardStep.Nominee]: "Nominee",
  [WizardStep.References]: "References",
  [WizardStep.Documents]: "Documents",
  [WizardStep.Review]: "Review",
};

export function stepsForCategory(categoryId: string | null): WizardStep[] {
  const full = [
    WizardStep.Personal,
    WizardStep.Address,
    WizardStep.Employment,
    WizardStep.Income,
    WizardStep.ExistingLoans,
    WizardStep.LoanRequirement,
    WizardStep.Nominee,
    WizardStep.References,
    WizardStep.Documents,
    WizardStep.Review,
  ];

  switch (categoryId) {
    case "vehicle":
      return [
        WizardStep.Personal,
        WizardStep.Address,
        WizardStep.Employment,
        WizardStep.Income,
        WizardStep.LoanRequirement,
        WizardStep.Nominee,
        WizardStep.Documents,
        WizardStep.Review,
      ];
    case "lap":
      return [
        WizardStep.Personal,
        WizardStep.Address,
        WizardStep.Employment,
        WizardStep.Income,
        WizardStep.ExistingLoans,
        WizardStep.PropertyDetails,
        WizardStep.LoanRequirement,
        WizardStep.Nominee,
        WizardStep.References,
        WizardStep.Documents,
        WizardStep.Review,
      ];
    case "education":
      return [
        WizardStep.Personal,
        WizardStep.Address,
        WizardStep.Employment,
        WizardStep.Income,
        WizardStep.LoanRequirement,
        WizardStep.Nominee,
        WizardStep.References,
        WizardStep.Documents,
        WizardStep.Review,
      ];
    case "personal":
    case "home":
    case "business":
    default:
      return full;
  }
}

/**
 * Profile page dropdown options — mirror the Flutter app's own
 * `core/constants/profile_options.dart` and `indian_states.dart` exactly.
 * Free strings, not enums (the backend's `UpdateCustomerProfileDto`
 * doesn't hard-enforce a closed set here either — same convention as
 * `employmentStatus` generally). Deliberately separate from the wizard's
 * own local GENDER_OPTIONS/EMPLOYMENT_STATUS_OPTIONS/etc. in
 * `components/app/wizard/steps.tsx`: Flutter itself uses different option
 * lists for its Application Wizard vs. its Profile screen (e.g. Profile's
 * employment-status list has 7 options, the wizard's has 5), so matching
 * each web screen to its own Flutter counterpart is the correct behavior,
 * not an inconsistency to fix.
 */
export const PROFILE_GENDER_OPTIONS = ["Male", "Female", "Other"] as const;
export const PROFILE_MARITAL_STATUS_OPTIONS = ["Single", "Married", "Divorced", "Widowed"] as const;
export const PROFILE_EMPLOYMENT_STATUS_OPTIONS = [
  "Salaried",
  "Self-Employed (Business)",
  "Self-Employed (Professional)",
  "Student",
  "Homemaker",
  "Retired",
  "Unemployed",
] as const;
export const PROFILE_NOMINEE_RELATIONSHIP_OPTIONS = ["Spouse", "Parent", "Child", "Sibling", "Other"] as const;

/** India's 28 states + 8 union territories, for the Profile page's "State" dropdown. */
export const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

/** `apps/backend/src/documents/documents.constants.ts` */
export const MAX_DOCUMENT_FILE_SIZE_BYTES = 10 * 1024 * 1024;
export const ALLOWED_DOCUMENT_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "application/pdf",
];
