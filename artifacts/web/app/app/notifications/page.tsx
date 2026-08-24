"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/app/auth-context";
import { useAuthGuard, useSessionExpiredHandler } from "@/lib/app/use-auth-guard";
import { useApiQuery } from "@/lib/app/use-api";
import type { AppNotification } from "@/lib/app/types";
import { PageLoading, PageError, EmptyState } from "@/components/app/PageStates";
import { cn } from "@/lib/utils";

/** Mirrors the Flutter app's `navigateToNotificationTarget` (relatedEntityType -> route). */
function notificationTargetPath(n: AppNotification): string | null {
  switch (n.relatedEntityType) {
    case "loan_application":
      return n.relatedEntityId ? `/app/applications/${n.relatedEntityId}` : null;
    case "document":
      return "/app/documents";
    case "customer_profile":
      return "/app/profile";
    default:
      return null;
  }
}

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function NotificationsPage() {
  const { ready } = useAuthGuard();
  const { api } = useAuth();
  const router = useRouter();
  const handleSessionExpired = useSessionExpiredHandler();
  const { data: notifications, loading, error, refetch } = useApiQuery<AppNotification[]>(
    ready ? "/v1/notifications" : null,
    [ready],
  );

  if (!ready || loading) return <PageLoading />;
  if (error) return <PageError message={error} onRetry={refetch} />;

  async function markAsRead(id: string) {
    try {
      await api.patch(`/v1/notifications/${id}/read`);
      refetch();
    } catch (err) {
      handleSessionExpired(err);
    }
  }

  function handleNotificationClick(n: AppNotification) {
    if (!n.isRead) void markAsRead(n.id);
    const target = notificationTargetPath(n);
    if (target) router.push(target);
  }

  const list = notifications ?? [];

  return (
    <div>
      <h1 className="text-h1 text-ink mb-7">Notifications</h1>

      {list.length === 0 && (
        <EmptyState title="No notifications yet" body="Updates about your applications will show up here." />
      )}

      {list.length > 0 && (
        <ul className="flex flex-col gap-2">
          {list.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => handleNotificationClick(n)}
                className={cn(
                  "w-full text-left rounded-lg border p-4 transition-colors",
                  n.isRead ? "border-line bg-surface" : "border-blue-500/30 bg-blue-500/[0.04]",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className={cn("text-body", n.isRead ? "text-ink font-normal" : "text-ink font-semibold")}>
                    {n.title}
                  </p>
                  {!n.isRead && <span aria-hidden className="mt-1.5 size-2 rounded-full bg-blue-500 shrink-0" />}
                </div>
                <p className="text-caption text-slate-600 mt-1">{n.body}</p>
                <p className="text-caption text-slate-400 mt-1.5">{timeAgo(n.createdAt)}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
