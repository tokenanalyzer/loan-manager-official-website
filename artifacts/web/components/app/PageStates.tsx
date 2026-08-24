import type { ReactNode } from "react";

export function PageLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" aria-busy="true" className="flex items-center justify-center py-16 text-slate-400 text-body">
      {label}
    </div>
  );
}

export function PageError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-lg border border-line bg-linen p-6 text-center">
      <p className="text-body text-ink mb-3">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="text-caption font-medium text-blue-600 hover:underline">
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-line p-8 text-center">
      <p className="text-h3 text-ink mb-1.5">{title}</p>
      <p className="text-body text-slate-600 mb-5">{body}</p>
      {action}
    </div>
  );
}
