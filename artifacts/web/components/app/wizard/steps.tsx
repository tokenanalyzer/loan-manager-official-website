import { TextField, NumberField, DateField, SelectField, CheckboxField, StepGrid } from "./fields";
import type { ApplicationWizardController } from "@/lib/app/wizard-state";
import { PROPERTY_TYPE_OPTIONS, PROPERTY_OWNERSHIP_OPTIONS, LOAN_CATEGORIES } from "@/lib/app/constants";
import { inr } from "@/lib/utils";
import { DocumentsChecklist } from "@/components/app/DocumentsChecklist";

const EMPLOYMENT_STATUS_OPTIONS = ["Salaried", "Self-employed", "Business owner", "Retired", "Other"] as const;
const RESIDENCE_TYPE_OPTIONS = ["Owned", "Rented", "Family-owned", "Company-provided"] as const;
const GENDER_OPTIONS = ["Male", "Female", "Other", "Prefer not to say"] as const;
const MARITAL_STATUS_OPTIONS = ["Single", "Married", "Divorced", "Widowed"] as const;
const RELATIONSHIP_OPTIONS = ["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"] as const;

type StepProps = { controller: ApplicationWizardController };

export function PersonalStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <StepGrid>
      <TextField
        label="Full name"
        value={form.fullName}
        onChange={(v) => update("fullName", v)}
        error={errors.fullName}
        required
        autoComplete="name"
      />
      <TextField
        label="Mobile number"
        value={form.mobileNumber}
        onChange={(v) => update("mobileNumber", v.replace(/\D/g, "").slice(0, 10))}
        error={errors.mobileNumber}
        hint="Only needed if different from your sign-in number."
      />
      <DateField
        label="Date of birth"
        value={form.dateOfBirth}
        onChange={(v) => update("dateOfBirth", v)}
        error={errors.dateOfBirth}
        required
      />
      <SelectField
        label="Gender"
        value={form.gender}
        onChange={(v) => update("gender", v)}
        options={GENDER_OPTIONS}
      />
      <SelectField
        label="Marital status"
        value={form.maritalStatus}
        onChange={(v) => update("maritalStatus", v)}
        options={MARITAL_STATUS_OPTIONS}
      />
      <TextField label="Father's name" value={form.fatherName} onChange={(v) => update("fatherName", v)} />
      <TextField label="Mother's name" value={form.motherName} onChange={(v) => update("motherName", v)} />
      <TextField
        label="PAN number"
        value={form.panNumber}
        onChange={(v) => update("panNumber", v.toUpperCase().slice(0, 10))}
        error={errors.panNumber}
        hint="e.g. ABCDE1234F"
      />
      <TextField
        label="Aadhaar number"
        value={form.aadhaarNumber}
        onChange={(v) => update("aadhaarNumber", v.replace(/\D/g, "").slice(0, 12))}
        error={errors.aadhaarNumber}
        hint="12 digits. Stored securely — only the last 4 digits are ever shown back to you."
      />
    </StepGrid>
  );
}

export function AddressStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <StepGrid>
      <TextField
        label="Address line 1"
        value={form.addressLine1}
        onChange={(v) => update("addressLine1", v)}
        error={errors.addressLine1}
        required
      />
      <TextField label="Address line 2" value={form.addressLine2} onChange={(v) => update("addressLine2", v)} />
      <TextField label="City" value={form.city} onChange={(v) => update("city", v)} error={errors.city} required />
      <TextField
        label="State"
        value={form.state}
        onChange={(v) => update("state", v)}
        error={errors.state}
        required
      />
      <TextField
        label="PIN code"
        value={form.postalCode}
        onChange={(v) => update("postalCode", v.replace(/\D/g, "").slice(0, 6))}
        error={errors.postalCode}
        required
      />
      <SelectField
        label="Residence type"
        value={form.residenceType}
        onChange={(v) => update("residenceType", v)}
        options={RESIDENCE_TYPE_OPTIONS}
      />
      <NumberField
        label="Years at current address"
        value={form.yearsAtCurrentAddress}
        onChange={(v) => update("yearsAtCurrentAddress", v)}
      />
      <TextField
        label="Permanent address (if different)"
        value={form.permanentAddress}
        onChange={(v) => update("permanentAddress", v)}
      />
    </StepGrid>
  );
}

export function EmploymentStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <StepGrid>
      <SelectField
        label="Employment status"
        value={form.employmentStatus}
        onChange={(v) => update("employmentStatus", v)}
        options={EMPLOYMENT_STATUS_OPTIONS}
        error={errors.employmentStatus}
        required
      />
      <TextField label="Company name" value={form.companyName} onChange={(v) => update("companyName", v)} />
      <TextField label="Designation" value={form.designation} onChange={(v) => update("designation", v)} />
      <DateField label="Joining date" value={form.joiningDate} onChange={(v) => update("joiningDate", v)} />
      <TextField label="Office address" value={form.officeAddress} onChange={(v) => update("officeAddress", v)} />
      <TextField
        label="Office phone"
        value={form.officePhone}
        onChange={(v) => update("officePhone", v.replace(/\D/g, "").slice(0, 10))}
        error={errors.officePhone}
      />
    </StepGrid>
  );
}

export function IncomeStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <StepGrid>
      <NumberField
        label="Monthly income"
        value={form.monthlyIncome}
        onChange={(v) => update("monthlyIncome", v)}
        error={errors.monthlyIncome}
        required
        prefix="₹"
      />
      <NumberField
        label="Additional monthly income"
        value={form.additionalIncome}
        onChange={(v) => update("additionalIncome", v)}
        prefix="₹"
      />
    </StepGrid>
  );
}

export function ExistingLoansStep({ controller }: StepProps) {
  const { form, update } = controller;
  return (
    <div className="flex flex-col gap-5">
      <StepGrid>
        <NumberField
          label="Current monthly EMI (all loans)"
          value={form.currentMonthlyEmi}
          onChange={(v) => update("currentMonthlyEmi", v)}
          prefix="₹"
        />
        <NumberField
          label="Credit cards held"
          value={form.creditCardCount}
          onChange={(v) => update("creditCardCount", v)}
        />
        <NumberField
          label="Credit card outstanding"
          value={form.creditCardOutstanding}
          onChange={(v) => update("creditCardOutstanding", v)}
          prefix="₹"
        />
        <NumberField
          label="Other existing loans outstanding"
          value={form.existingLoansOutstanding}
          onChange={(v) => update("existingLoansOutstanding", v)}
          prefix="₹"
        />
      </StepGrid>
      <CheckboxField
        label="I have an active loan I'm looking to transfer or top up"
        checked={form.hasActiveExternalLoan}
        onChange={(v) => update("hasActiveExternalLoan", v)}
      />
      {form.hasActiveExternalLoan && (
        <StepGrid>
          <TextField
            label="Current lender"
            value={form.externalLoanLenderName}
            onChange={(v) => update("externalLoanLenderName", v)}
          />
          <NumberField
            label="Outstanding amount"
            value={form.externalLoanOutstandingAmount}
            onChange={(v) => update("externalLoanOutstandingAmount", v)}
            prefix="₹"
          />
          <TextField
            label="Account number (last 4 digits)"
            value={form.externalLoanAccountLast4}
            onChange={(v) => update("externalLoanAccountLast4", v.replace(/\D/g, "").slice(0, 4))}
          />
        </StepGrid>
      )}
    </div>
  );
}

export function PropertyDetailsStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <div className="flex flex-col gap-5">
      <StepGrid>
        <SelectField
          label="Property type"
          value={form.propertyType}
          onChange={(v) => update("propertyType", v)}
          options={PROPERTY_TYPE_OPTIONS}
          error={errors.propertyType}
          required
        />
        <SelectField
          label="Ownership"
          value={form.propertyOwnership}
          onChange={(v) => update("propertyOwnership", v)}
          options={PROPERTY_OWNERSHIP_OPTIONS}
          error={errors.propertyOwnership}
          required
        />
        <TextField
          label="Property address"
          value={form.propertyAddress}
          onChange={(v) => update("propertyAddress", v)}
          error={errors.propertyAddress}
          required
        />
        <NumberField
          label="Estimated property value"
          value={form.propertyValue}
          onChange={(v) => update("propertyValue", v)}
          error={errors.propertyValue}
          required
          prefix="₹"
        />
      </StepGrid>
      <CheckboxField
        label="There is an existing loan on this property"
        checked={form.hasExistingLoanOnProperty}
        onChange={(v) => update("hasExistingLoanOnProperty", v)}
      />
      {form.hasExistingLoanOnProperty && (
        <StepGrid>
          <NumberField
            label="Outstanding amount on that loan"
            value={form.existingLoanOutstandingAmount}
            onChange={(v) => update("existingLoanOutstandingAmount", v)}
            error={errors.existingLoanOutstandingAmount}
            prefix="₹"
          />
        </StepGrid>
      )}
    </div>
  );
}

export function LoanRequirementStep({ controller, categoryId }: StepProps & { categoryId: string }) {
  const { form, update, errors } = controller;
  const categoryName = LOAN_CATEGORIES.find((c) => c.id === categoryId)?.name ?? "loan";
  return (
    <div className="flex flex-col gap-5">
      <p className="text-body text-slate-600">Tell us how much you need for your {categoryName.toLowerCase()}.</p>
      <StepGrid>
        <NumberField
          label="Requested amount"
          value={form.requestedAmount}
          onChange={(v) => update("requestedAmount", v)}
          error={errors.requestedAmount}
          required
          prefix="₹"
        />
        <NumberField
          label="Requested term (months)"
          value={form.requestedTermMonths}
          onChange={(v) => update("requestedTermMonths", v)}
          error={errors.requestedTermMonths}
          required
        />
      </StepGrid>
      <TextField label="Purpose (optional)" value={form.purpose} onChange={(v) => update("purpose", v)} />
    </div>
  );
}

export function NomineeStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <StepGrid>
      <TextField
        label="Nominee name"
        value={form.nomineeName}
        onChange={(v) => update("nomineeName", v)}
        error={errors.nomineeName}
        required
      />
      <SelectField
        label="Relationship"
        value={form.nomineeRelationship}
        onChange={(v) => update("nomineeRelationship", v)}
        options={RELATIONSHIP_OPTIONS}
        error={errors.nomineeRelationship}
        required
      />
      <TextField
        label="Nominee phone"
        value={form.nomineePhone}
        onChange={(v) => update("nomineePhone", v.replace(/\D/g, "").slice(0, 10))}
        error={errors.nomineePhone}
        required
      />
    </StepGrid>
  );
}

export function ReferencesStep({ controller }: StepProps) {
  const { form, update, errors } = controller;
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-h3 text-ink mb-3">Reference 1</h3>
        <StepGrid>
          <TextField
            label="Name"
            value={form.reference1Name}
            onChange={(v) => update("reference1Name", v)}
            error={errors.reference1Name}
            required
          />
          <TextField
            label="Phone"
            value={form.reference1Phone}
            onChange={(v) => update("reference1Phone", v.replace(/\D/g, "").slice(0, 10))}
            error={errors.reference1Phone}
            required
          />
          <SelectField
            label="Relationship"
            value={form.reference1Relationship}
            onChange={(v) => update("reference1Relationship", v)}
            options={RELATIONSHIP_OPTIONS}
            error={errors.reference1Relationship}
            required
          />
        </StepGrid>
      </div>
      <div>
        <h3 className="text-h3 text-ink mb-3">Reference 2</h3>
        <StepGrid>
          <TextField
            label="Name"
            value={form.reference2Name}
            onChange={(v) => update("reference2Name", v)}
            error={errors.reference2Name}
            required
          />
          <TextField
            label="Phone"
            value={form.reference2Phone}
            onChange={(v) => update("reference2Phone", v.replace(/\D/g, "").slice(0, 10))}
            error={errors.reference2Phone}
            required
          />
          <SelectField
            label="Relationship"
            value={form.reference2Relationship}
            onChange={(v) => update("reference2Relationship", v)}
            options={RELATIONSHIP_OPTIONS}
            error={errors.reference2Relationship}
            required
          />
        </StepGrid>
      </div>
    </div>
  );
}

export function DocumentsStep({
  categoryId,
  onReadyChange,
}: {
  categoryId: string;
  onReadyChange: (ready: boolean) => void;
}) {
  return (
    <div>
      <p className="text-body text-slate-600 mb-5">
        Upload every document marked <span className="text-error">*</span> below to continue.
      </p>
      <DocumentsChecklist categoryId={categoryId} onReadyChange={onReadyChange} />
    </div>
  );
}

export function ReviewStep({ controller, categoryId }: StepProps & { categoryId: string }) {
  const { form, goToStep, steps } = controller;
  const categoryName = LOAN_CATEGORIES.find((c) => c.id === categoryId)?.name ?? "Loan";
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-lg border border-line bg-surface p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-h3 text-ink">{categoryName}</h3>
          {steps.length > 0 && (
            <button type="button" onClick={() => goToStep(steps[0]!)} className="text-caption text-blue-600 hover:underline">
              Edit
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 text-body">
          <p className="text-slate-600">Amount</p>
          <p className="text-ink text-right">{form.requestedAmount ? inr(form.requestedAmount) : "—"}</p>
          <p className="text-slate-600">Term</p>
          <p className="text-ink text-right">
            {form.requestedTermMonths ? `${form.requestedTermMonths} months` : "—"}
          </p>
          <p className="text-slate-600">Applicant</p>
          <p className="text-ink text-right">{form.fullName || "—"}</p>
        </div>
      </div>
    </div>
  );
}
