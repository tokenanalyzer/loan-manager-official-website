/**
 * Types mirrored from the real backend response/request DTOs
 * (`apps/backend/src/**\/dto/*.ts` in the main `loan-manager` monorepo,
 * inspected read-only — never guessed). Kept as plain interfaces here
 * rather than imported across repos, matching how this project already
 * duplicates business constants between the backend and the Flutter app
 * (see `lib/app/constants.ts`).
 */

export type UserRole = "customer" | "employee" | "manager" | "org_admin" | "admin";

export interface EmployeeProfileFields {
  employeeCode: string;
  department: string | null;
  branch: string | null;
  hireDate: string | null;
}

/** `GET/POST /v1/auth/session`, `GET/PATCH /v1/auth/me` */
export interface UserProfile {
  id: string;
  firebaseUid: string;
  email: string | null;
  phone: string | null;
  fullName: string | null;
  photoUrl: string | null;
  role: UserRole;
  isActive: boolean;
  employeeProfile?: EmployeeProfileFields;
}

export type KycStatus = "not_submitted" | "pending_review" | "verified" | "rejected";

/** `GET/PATCH /v1/customers/me` */
export interface CustomerProfile {
  userId: string;
  dateOfBirth: string | null;
  panNumber: string | null;
  aadhaarLast4: string | null;
  kycStatus: KycStatus;
  kycRejectionReason: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  employmentStatus: string | null;
  monthlyIncome: string | null;
  marketingConsent: boolean;
  dataConsentAcceptedAt: string | null;
  bankAccountLast4: string | null;
  bankIfscCode: string | null;
  bankAccountHolderName: string | null;
  nomineeName: string | null;
  nomineeRelationship: string | null;
  nomineePhone: string | null;
  gender: string | null;
  maritalStatus: string | null;
  fatherName: string | null;
  motherName: string | null;
  residenceType: string | null;
  yearsAtCurrentAddress: number | null;
  permanentAddress: string | null;
  companyName: string | null;
  designation: string | null;
  joiningDate: string | null;
  officeAddress: string | null;
  officePhone: string | null;
  additionalIncome: string | null;
  currentMonthlyEmi: string | null;
  creditCardCount: number | null;
  creditCardOutstanding: string | null;
  existingLoansOutstanding: string | null;
  hasActiveExternalLoan: boolean | null;
  externalLoanLenderName: string | null;
  externalLoanOutstandingAmount: string | null;
  externalLoanAccountLast4: string | null;
  reference1Name: string | null;
  reference1Phone: string | null;
  reference1Relationship: string | null;
  reference2Name: string | null;
  reference2Phone: string | null;
  reference2Relationship: string | null;
}

/**
 * `PATCH /v1/customers/me` body — every field optional (partial update),
 * matching `UpdateCustomerProfileDto` exactly. Deliberately its own shape,
 * not derived from `CustomerProfile` above: the response DTO serializes
 * decimal columns (`monthlyIncome` etc.) as strings, but the request DTO's
 * `@IsNumber()` fields take actual numbers — the two are not the same
 * shape even though several field names match. `aadhaarNumber` is
 * write-only (never comes back — see `CustomerProfile.aadhaarLast4`).
 */
export interface UpdateCustomerProfileInput {
  fullName?: string;
  mobileNumber?: string;
  dateOfBirth?: string;
  panNumber?: string;
  aadhaarNumber?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  employmentStatus?: string;
  monthlyIncome?: number;
  marketingConsent?: boolean;
  acceptDataConsent?: boolean;
  bankAccountNumber?: string;
  bankIfscCode?: string;
  bankAccountHolderName?: string;
  nomineeName?: string;
  nomineeRelationship?: string;
  nomineePhone?: string;
  gender?: string;
  maritalStatus?: string;
  fatherName?: string;
  motherName?: string;
  residenceType?: string;
  yearsAtCurrentAddress?: number;
  permanentAddress?: string;
  companyName?: string;
  designation?: string;
  joiningDate?: string;
  officeAddress?: string;
  officePhone?: string;
  additionalIncome?: number;
  currentMonthlyEmi?: number;
  creditCardCount?: number;
  creditCardOutstanding?: number;
  existingLoansOutstanding?: number;
  hasActiveExternalLoan?: boolean;
  externalLoanLenderName?: string;
  externalLoanOutstandingAmount?: number;
  externalLoanAccountLast4?: string;
  reference1Name?: string;
  reference1Phone?: string;
  reference1Relationship?: string;
  reference2Name?: string;
  reference2Phone?: string;
  reference2Relationship?: string;
}

export type LoanRequestType = "FRESH_LOAN" | "TOP_UP" | "BALANCE_TRANSFER" | "BT_TOPUP" | "BT_FRESH";

/** `POST /v1/loan-applications` body — matches `CreateLoanApplicationDto` exactly. */
export interface CreateLoanApplicationInput {
  requestedAmount: number;
  requestedTermMonths: number;
  purpose?: string;
  categoryId?: string;
  requestType?: LoanRequestType;
  propertyType?: string;
  propertyOwnership?: string;
  propertyAddress?: string;
  propertyValue?: number;
  hasExistingLoanOnProperty?: boolean;
  existingLoanOutstandingAmount?: number;
}

export type LoanApplicationStatus =
  | "submitted"
  | "under_review"
  | "query_raised"
  | "approved"
  | "rejected"
  | "withdrawn";

/**
 * Lending-Authority Separation, Phase 4E — which layer of the backend's
 * `composeCustomerStatusDisplay` produced a `CustomerDisplayStatus`.
 * Presentation-only signal (e.g. tone selection); never re-derive meaning
 * from it beyond that.
 */
export type CustomerDisplayStatusSource = "lender_outcome" | "customer_status" | "internal_fallback";

/**
 * Lending-Authority Separation, Phase 4C/4E — the backend's
 * server-computed customer-facing display
 * (`LoanApplicationResponseDto.customerDisplayStatus`, added Phase
 * 4C-impl-2). The single source of truth to render everywhere a
 * customer sees an application's status — never re-derive this from raw
 * `status` client-side. Never carries a lender name.
 */
export interface CustomerDisplayStatus {
  key: string;
  label: string;
  source: CustomerDisplayStatusSource;
}

export type LoanStatus = "pending" | "approved" | "rejected" | "active" | "closed" | "defaulted";

export interface LoanSummary {
  id: string;
  loanNumber: string;
  principalAmount: string;
  interestRate: string;
  termMonths: number;
  status: LoanStatus;
  disbursedAt: string | null;
  maturityDate: string | null;
  monthlyInstallment: number;
  totalInterest: number;
  totalPayable: number;
  disbursementReference: string | null;
  disbursedById: string | null;
  disbursedByName: string | null;
  disbursementNotes: string | null;
}

/** `GET /v1/loan-applications`, `GET /v1/loan-applications/:id`, `POST /v1/loan-applications` */
export interface LoanApplication {
  id: string;
  caseNumber: string;
  applicantId: string;
  applicantName: string | null;
  reviewedById: string | null;
  reviewedByName: string | null;
  requestedAmount: string;
  requestedTermMonths: number;
  purpose: string | null;
  categoryId: string | null;
  requestType: string;
  status: LoanApplicationStatus;
  submittedAt: string;
  reviewedAt: string | null;
  rejectionReason: string | null;
  assignedToId: string | null;
  assignedToName: string | null;
  assignedAt: string | null;
  queryMessage: string | null;
  queryRaisedById: string | null;
  queryRaisedByName: string | null;
  queryRaisedAt: string | null;
  queryRespondedAt: string | null;
  waitingForCustomer: boolean;
  waitingForCustomerSince: string | null;
  propertyType: string | null;
  propertyOwnership: string | null;
  propertyAddress: string | null;
  propertyValue: string | null;
  hasExistingLoanOnProperty: boolean | null;
  existingLoanOutstandingAmount: string | null;
  loanId?: string;
  loan?: LoanSummary;
  /**
   * Lending-Authority Separation, Phase 4C/4E — render this for
   * customer-facing status wording (badges, banners); `status` above
   * stays available for non-display logic (e.g. active-application
   * filtering) but must never itself determine customer-facing wording.
   */
  customerDisplayStatus: CustomerDisplayStatus;
}

export type DocumentVerificationStatus = "pending" | "verified" | "rejected" | "reupload_requested";

/** One uploaded document — inside a `DocumentSlot`. */
export interface DocumentRecord {
  id: string;
  documentTypeCode: string;
  slotIndex: number;
  label: string | null;
  originalFileName: string;
  mimeType: string | null;
  fileSizeBytes: string | null;
  uploadedAt: string;
  verificationStatus: DocumentVerificationStatus;
  verificationNote: string | null;
  verifiedById: string | null;
  verifiedByName: string | null;
  verifiedAt: string | null;
  currentVersionId: string | null;
}

export interface DocumentSlot {
  slotIndex: number;
  isUploaded: boolean;
  document?: DocumentRecord;
}

export type DocumentCategory =
  | "identity"
  | "income"
  | "employment"
  | "balance_transfer"
  | "loan_specific"
  | "photo"
  | "other";

export interface DocumentTypeOverview {
  code: string;
  label: string;
  isRequired: boolean;
  maxUploads: number;
  slots: DocumentSlot[];
  requirementGroupCode?: string;
}

export interface DocumentCategoryGroup {
  category: DocumentCategory;
  types: DocumentTypeOverview[];
}

/** `GET /v1/documents` */
export interface DocumentsOverview {
  categories: DocumentCategoryGroup[];
}

/** `GET /v1/documents/:id/versions` — matches `DocumentVersionCustomerResponseDto` exactly. */
export interface DocumentVersion {
  id: string;
  versionNumber: number;
  originalFileName: string;
  mimeType: string | null;
  fileSizeBytes: string | null;
  uploadedAt: string;
  verificationStatus: DocumentVerificationStatus;
  verificationNote: string | null;
  verifiedAt: string | null;
  /** Null = this is the current version (or was never superseded). */
  supersededAt: string | null;
}

/** `GET/PATCH /v1/notifications` */
export interface AppNotification {
  id: string;
  title: string;
  body: string;
  relatedEntityType: string | null;
  relatedEntityId: string | null;
  isRead: boolean;
  createdAt: string;
}
