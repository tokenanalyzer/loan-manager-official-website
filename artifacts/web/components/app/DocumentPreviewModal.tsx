"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/app/auth-context";
import { useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { ApiError } from "@/lib/app/api-client";
import { PageLoading, PageError } from "@/components/app/PageStates";
import { CloseIcon } from "@/components/app/icons";

export interface DocumentPreviewTarget {
  id: string;
  fileName: string;
  mimeType: string | null;
}

/**
 * Owns which document (if any) is currently being previewed. A plain
 * `useState` wrapper rather than context/global state — the preview is
 * always local to whichever list rendered it (Documents checklist today,
 * Version History later), matching how `DocumentsChecklist` already
 * manages its own upload/error state per row.
 */
export function useDocumentPreview() {
  const [target, setTarget] = useState<DocumentPreviewTarget | null>(null);
  return { target, open: setTarget, close: () => setTarget(null) };
}

function isPdfTarget(target: DocumentPreviewTarget): boolean {
  return target.mimeType === "application/pdf" || target.fileName.toLowerCase().endsWith(".pdf");
}

/** Triggers a browser download from an in-memory blob — never a plain `<a href>` to the protected endpoint, since that would be unauthenticated. */
function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * In-app preview + download for a single uploaded document, fetched
 * through the existing authenticated `api.getBlob()` path
 * (`GET /v1/documents/:id/content`) — mirrors the Flutter app's own
 * `DocumentPreviewScreen`: images and PDFs render inline, anything else
 * falls back to a "can't preview, download instead" state, all reachable
 * from a single reusable `target`/`onClose` pair so Version History can
 * open the same modal for an older version later.
 */
export function DocumentPreviewModal({
  target,
  onClose,
}: {
  target: DocumentPreviewTarget | null;
  onClose: () => void;
}) {
  const { api } = useAuth();
  const handleSessionExpired = useSessionExpiredHandler();
  const [status, setStatus] = useState<"loading" | "error" | "unsupported" | "ready">("loading");
  const [blob, setBlob] = useState<Blob | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!target) return;
    let cancelled = false;
    // Nested so the setState calls below aren't direct statements in the
    // effect body itself — matches the same pattern already used by
    // `use-api.ts`'s `useApiQuery` for the identical reason (avoids an
    // eslint react-hooks/set-state-in-effect false positive on what is
    // otherwise this effect's normal "sync with an external system" job).
    const load = async () => {
      setStatus("loading");
      setBlob(null);
      setErrorMessage(null);
      try {
        const result = await api.getBlob(`/v1/documents/${target.id}/content`);
        if (cancelled) return;
        setBlob(result);
        setStatus("ready");
      } catch (err) {
        if (cancelled) return;
        if (handleSessionExpired(err)) return;
        setErrorMessage(err instanceof ApiError ? err.message : "Could not load this document.");
        setStatus("error");
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target?.id]);

  // Derived, not stored state — `useMemo` (not an effect) creates the
  // blob: URL synchronously from `blob`'s identity; the effect below only
  // ever revokes, in its cleanup, never via a synchronous setState call.
  const objectUrl = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);
  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  useEffect(() => {
    if (!target) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const pdf = isPdfTarget(target);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={target.fileName}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <p className="min-w-0 truncate text-body font-medium text-ink">{target.fileName}</p>
          <div className="flex shrink-0 items-center gap-4">
            {blob && (
              <button
                type="button"
                onClick={() => downloadBlob(blob, target.fileName)}
                className="text-caption font-medium text-blue-600 hover:underline"
              >
                Download
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="text-slate-500 hover:text-ink"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex min-h-[320px] flex-1 items-center justify-center overflow-auto bg-ink/[0.02] p-4">
          {status === "loading" && <PageLoading label="Loading document…" />}
          {status === "error" && <PageError message={errorMessage ?? "Something went wrong."} />}
          {status === "unsupported" && (
            <div className="text-center">
              <p className="mb-3 text-body text-ink">This file type can&apos;t be previewed here yet.</p>
              {blob && (
                <button
                  type="button"
                  onClick={() => downloadBlob(blob, target.fileName)}
                  className="text-caption font-medium text-blue-600 hover:underline"
                >
                  Download instead
                </button>
              )}
            </div>
          )}
          {status === "ready" &&
            objectUrl &&
            (pdf ? (
              <embed
                src={objectUrl}
                type="application/pdf"
                className="h-[70vh] w-full"
                onError={() => setStatus("unsupported")}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- blob: URL, next/image can't optimize it
              <img
                src={objectUrl}
                alt={target.fileName}
                className="max-h-[70vh] max-w-full object-contain"
                onError={() => setStatus("unsupported")}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
