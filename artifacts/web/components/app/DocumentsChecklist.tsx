"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/app/auth-context";
import { useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import { ApiError } from "@/lib/app/api-client";
import type { DocumentsOverview, DocumentTypeOverview } from "@/lib/app/types";
import { ALLOWED_DOCUMENT_MIME_TYPES, MAX_DOCUMENT_FILE_SIZE_BYTES } from "@/lib/app/constants";
import { PageLoading, PageError, EmptyState } from "@/components/app/PageStates";
import { DocumentStatusBadge } from "@/components/app/StatusBadge";
import { UploadIcon } from "@/components/app/icons";
import { DocumentPreviewModal, useDocumentPreview } from "@/components/app/DocumentPreviewModal";
import { VersionHistoryModal, useVersionHistory } from "@/components/app/VersionHistoryModal";

const CATEGORY_LABEL: Record<string, string> = {
  identity: "Identity",
  income: "Income",
  employment: "Employment",
  balance_transfer: "Balance transfer",
  loan_specific: "Loan-specific",
  photo: "Photo",
  other: "Other",
};

function validateFile(file: File): string | null {
  if (!ALLOWED_DOCUMENT_MIME_TYPES.includes(file.type)) {
    return "Unsupported file type. Upload a JPEG, PNG, WEBP, HEIC or PDF.";
  }
  if (file.size > MAX_DOCUMENT_FILE_SIZE_BYTES) {
    return "File is too large. Maximum size is 10 MB.";
  }
  return null;
}

/**
 * True once every required document type has at least one upload —
 * honoring OR-groups (`requirementGroupCode`) the same way the backend's
 * own submission gate does (`DocumentsService.getMissingRequiredDocumentsForSubmission`):
 * a group is satisfied if *any* member type has *any* upload, not every
 * member individually.
 */
function allRequiredSatisfied(overview: DocumentsOverview): boolean {
  const types = overview.categories.flatMap((group) => group.types);
  const groups = new Map<string, DocumentTypeOverview[]>();
  const standalone: DocumentTypeOverview[] = [];

  for (const type of types) {
    if (type.requirementGroupCode) {
      const list = groups.get(type.requirementGroupCode) ?? [];
      list.push(type);
      groups.set(type.requirementGroupCode, list);
    } else {
      standalone.push(type);
    }
  }

  const isUploaded = (type: DocumentTypeOverview) => type.slots.some((slot) => slot.isUploaded);

  for (const type of standalone) {
    if (type.isRequired && !isUploaded(type)) return false;
  }
  for (const members of groups.values()) {
    const required = members.filter((t) => t.isRequired);
    if (required.length > 0 && !required.some(isUploaded)) return false;
  }
  return true;
}

function DocumentTypeRow({
  type,
  onRefresh,
  onPreview,
  onViewHistory,
}: {
  type: DocumentTypeOverview;
  onRefresh: () => void;
  onPreview: (target: { id: string; fileName: string; mimeType: string | null }) => void;
  onViewHistory: (target: { id: string; fileName: string }) => void;
}) {
  const { api } = useAuth();
  const handleSessionExpired = useSessionExpiredHandler();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pendingSlot, setPendingSlot] = useState<number | null>(null);
  const [rowError, setRowError] = useState<string | null>(null);
  const [targetSlot, setTargetSlot] = useState<number | null>(null);

  function triggerUpload(slotIndex: number) {
    setTargetSlot(slotIndex);
    setRowError(null);
    inputRef.current?.click();
  }

  async function handleFileChosen(file: File | undefined) {
    if (!file || targetSlot === null) return;
    const validationError = validateFile(file);
    if (validationError) {
      setRowError(validationError);
      return;
    }
    setPendingSlot(targetSlot);
    try {
      const form = new FormData();
      form.append("documentTypeCode", type.code);
      form.append("slotIndex", String(targetSlot));
      form.append("file", file);
      await api.postForm("/v1/documents", form);
      onRefresh();
    } catch (err) {
      if (handleSessionExpired(err)) return;
      setRowError(err instanceof ApiError ? err.message : "Upload failed. Please try again.");
    } finally {
      setPendingSlot(null);
    }
  }

  async function handleDelete(documentId: string) {
    setRowError(null);
    try {
      await api.delete(`/v1/documents/${documentId}`);
      onRefresh();
    } catch (err) {
      if (handleSessionExpired(err)) return;
      setRowError(err instanceof ApiError ? err.message : "Could not delete this document.");
    }
  }

  return (
    <div className="border-b border-line py-4 last:border-0">
      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_DOCUMENT_MIME_TYPES.join(",")}
        className="sr-only"
        onChange={(e) => void handleFileChosen(e.target.files?.[0])}
      />
      <div className="flex items-center justify-between gap-3 mb-2">
        <p className="text-body font-medium text-ink">
          {type.label}
          {type.isRequired && <span className="text-error"> *</span>}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        {type.slots.map((slot) => (
          <div key={slot.slotIndex} className="flex items-center justify-between gap-3">
            {slot.isUploaded && slot.document ? (
              <>
                <div className="min-w-0 flex items-center gap-2">
                  <DocumentStatusBadge status={slot.document.verificationStatus} />
                  <button
                    type="button"
                    onClick={() =>
                      onPreview({
                        id: slot.document!.id,
                        fileName: slot.document!.originalFileName,
                        mimeType: slot.document!.mimeType,
                      })
                    }
                    className="truncate text-caption text-blue-600 hover:underline"
                  >
                    {slot.document.originalFileName}
                  </button>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onViewHistory({ id: slot.document!.id, fileName: slot.document!.originalFileName })
                    }
                    className="text-caption font-medium text-blue-600 hover:underline"
                  >
                    History
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerUpload(slot.slotIndex)}
                    disabled={pendingSlot === slot.slotIndex}
                    className="text-caption font-medium text-blue-600 hover:underline disabled:opacity-50"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(slot.document!.id)}
                    className="text-caption font-medium text-error hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => triggerUpload(slot.slotIndex)}
                disabled={pendingSlot === slot.slotIndex}
                className="flex items-center gap-2 text-caption font-medium text-blue-600 hover:underline disabled:opacity-50"
              >
                <UploadIcon className="size-4" />
                {pendingSlot === slot.slotIndex ? "Uploading…" : "Upload"}
              </button>
            )}
          </div>
        ))}
      </div>
      {rowError && (
        <p role="alert" className="mt-2 text-caption text-error">
          {rowError}
        </p>
      )}
      {type.slots.some((slot) => slot.isUploaded && slot.document?.verificationNote) && (
        <div className="mt-2 flex flex-col gap-1">
          {type.slots
            .filter((slot) => slot.isUploaded && slot.document?.verificationNote)
            .map((slot) => (
              <p key={slot.slotIndex} className="text-caption text-error">
                {slot.document!.verificationNote}
              </p>
            ))}
        </div>
      )}
    </div>
  );
}

/**
 * Fully catalog-driven document manager, matching the Flutter app's own
 * `DocumentsChecklist` (`apps/customer-app/lib/features/documents/documents_checklist.dart`):
 * every category/type/required-flag/slot-count comes from `GET /v1/documents`
 * at request time. `categoryId` scopes the catalog to a loan category's
 * documents step (adds that category's loan-specific types, matching
 * `DocumentsService.getRelevantTypes` server-side); omit it for the
 * standalone Documents tab.
 *
 * `onReadyChange` reports whether every required document (honoring
 * OR-groups) is currently satisfied — used by the application wizard to
 * gate its own "Continue" button past the Documents step, since the
 * backend hard-rejects submission otherwise
 * (`LoanApplicationsService.submit` → `getMissingRequiredDocumentsForSubmission`).
 */
export function DocumentsChecklist({
  categoryId,
  onReadyChange,
}: {
  categoryId?: string;
  onReadyChange?: (ready: boolean) => void;
}) {
  const path = categoryId ? `/v1/documents?categoryId=${encodeURIComponent(categoryId)}` : "/v1/documents";
  const { data, loading, error, refetch } = useApiQuery<DocumentsOverview>(path, [categoryId]);
  const preview = useDocumentPreview();
  const history = useVersionHistory();

  useEffect(() => {
    onReadyChange?.(data ? allRequiredSatisfied(data) : false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  if (loading) return <PageLoading />;
  if (error) return <PageError message={error} onRetry={refetch} />;

  const categories = data?.categories ?? [];

  return (
    <div>
      {categories.length === 0 && (
        <EmptyState title="Nothing to upload yet" body="Your document checklist will appear here once available." />
      )}
      {categories.map((group) => (
        <div key={group.category} className="rounded-lg border border-line bg-surface p-5 mb-5">
          <h2 className="text-h3 text-ink mb-1">{CATEGORY_LABEL[group.category] ?? group.category}</h2>
          <div>
            {group.types.map((type) => (
              <DocumentTypeRow
                key={type.code}
                type={type}
                onRefresh={refetch}
                onPreview={preview.open}
                onViewHistory={history.open}
              />
            ))}
          </div>
        </div>
      ))}
      <DocumentPreviewModal target={preview.target} onClose={preview.close} />
      <VersionHistoryModal target={history.target} onClose={history.close} />
    </div>
  );
}
