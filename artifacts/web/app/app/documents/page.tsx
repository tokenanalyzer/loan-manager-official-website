"use client";

import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { PageLoading } from "@/components/app/PageStates";
import { DocumentsChecklist } from "@/components/app/DocumentsChecklist";

export default function DocumentsPage() {
  const { ready } = useAuthGuard();

  if (!ready) return <PageLoading />;

  return (
    <div>
      <h1 className="text-h1 text-ink mb-1">Documents</h1>
      <p className="text-body text-slate-600 mb-7">
        Upload and track your documents here — JPEG, PNG, WEBP, HEIC or PDF, up to 10 MB.
      </p>
      <DocumentsChecklist />
    </div>
  );
}
