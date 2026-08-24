"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth-context";
import { SessionExpiredError } from "./api-client";

/**
 * Client-side redirect only — a UX nicety, never the security boundary.
 * There is no server session to check (per this app's security rules: no
 * manually-stored token, SDK persistence only), so every protected
 * `/app/**` page calls this and separately relies on the backend's own
 * `@Auth(UserRole.CUSTOMER)` guard rejecting any invalid/foreign token.
 */
export function useAuthGuard(): { ready: boolean } {
  const { firebaseUser, profile, loading, authError } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!firebaseUser || authError) {
      router.replace("/app/login");
    }
  }, [loading, firebaseUser, authError, router]);

  return { ready: !loading && Boolean(firebaseUser) && Boolean(profile) && !authError };
}

/** Routes to /app/session-expired on a 401 from any API call; re-throws everything else. */
export function useSessionExpiredHandler() {
  const router = useRouter();
  return (err: unknown) => {
    if (err instanceof SessionExpiredError) {
      router.replace("/app/session-expired");
      return true;
    }
    return false;
  };
}
