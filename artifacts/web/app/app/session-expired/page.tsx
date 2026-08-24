"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/app/auth-context";
import { NotificationsIcon } from "@/components/app/icons";

/**
 * Landed on from a 401 (see `lib/app/use-auth-guard.ts`'s
 * `useSessionExpiredHandler`) — a deliberate state, not a raw error page.
 */
export default function SessionExpiredPage() {
  const { signOut } = useAuth();
  const router = useRouter();

  return (
    <div className="w-full max-w-sm text-center">
      <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-attention/10">
        <NotificationsIcon className="size-7 text-attention" />
      </div>
      <h1 className="text-h1 text-ink mb-2">Session expired</h1>
      <p className="text-body text-slate-600 mb-7">
        For your security, you&apos;ve been signed out. Please sign in again to continue.
      </p>
      <button
        type="button"
        onClick={async () => {
          await signOut();
          router.replace("/app/login");
        }}
        className="w-full rounded-md grad-signal text-white font-semibold py-3.5
          shadow-[0_8px_22px_-10px_rgba(29,111,242,0.65)]"
      >
        Sign in again
      </button>
    </div>
  );
}
