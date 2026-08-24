"use client";

import { useState } from "react";
import { useApiQuery } from "@/lib/app/use-api";
import type { DocumentVersion } from "@/lib/app/types";
import { PageLoading, PageError, EmptyState } from "@/components/app/PageStates";
import { DocumentStatusBadge } from "@/components/app/StatusBadge";
import { CloseIcon } from "@/components/app/icons";

export interface VersionHistoryTarget {
  id: string;
  fileName: string;
}

/** Owns which document's version history (if any) is currently open — same shape as `useDocumentPreview`. */
export function useVersionHistory() {
  const [target, setTarget] = useState<VersionHistoryTarget | null>(null);
  return { target, open: setTarget, close: () => setTarget(null) };
}

function formatUploadedAt(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function VersionRow({ version }: { version: DocumentVersion }) {
  const isCurrent = version.supersededAt === null;
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-body font-semibold text-ink">
          Version {version.versionNumber}
          {isCurrent && <span className="font-normal text-slate-500"> · Current</span>}
        </p>
        <DocumentStatusBadge status={version.verificationStatus} />
      </div>
      <p className="mt-1.5 text-body text-ink">{version.originalFileName}</p>
      <p className="mt-0.5 text-caption text-slate-500">Uploaded {formatUploadedAt(version.uploadedAt)}</p>
      {version.verificationNote && <p className="mt-1.5 text-caption text-error">{version.verificationNote}</p>}
    </div>
  );
}

/**
 * Lists every upload ever made for a document type's slot, newest first —
 * mirrors the Flutter app's `DocumentVersionHistoryScreen` (a full screen
 * there; a modal here, matching how `DocumentPreviewModal` is already
 * presented on web). `supersededAt === null` marks the current version,
 * same convention `DocumentVersion` already documents.
 */
export function VersionHistoryModal({ target, onClose }: { target: VersionHistoryTarget | null; onClose: () => void }) {
  const { data, loading, error, refetch } = useApiQuery<DocumentVersion[]>(
    target ? `/v1/documents/${target.id}/versions` : null,
    [target?.id],
  );

  if (!target) return null;

  const versions = data ?? [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Version history — ${target.fileName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-lg bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <p className="min-w-0 truncate text-body font-medium text-ink">Version history — {target.fileName}</p>
          <button type="button" onClick={onClose} aria-label="Close version history" className="text-slate-500 hover:text-ink shrink-0">
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-5">
          {loading && <PageLoading label="Loading version history…" />}
          {error && <PageError message={error} onRetry={refetch} />}
          {!loading && !error && versions.length === 0 && (
            <EmptyState title="No history yet" body="No upload history for this document yet." />
          )}
          {!loading && !error && versions.length > 0 && (
            <div className="flex flex-col gap-3">
              {versions.map((v) => (
                <VersionRow key={v.id} version={v} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
