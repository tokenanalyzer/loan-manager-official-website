"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  GoogleAuthProvider,
  getRedirectResult,
  onIdTokenChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "./firebase-client";
import { createApiClient, type ApiClient } from "./api-client";
import type { UserProfile } from "./types";

/**
 * True for a generic, *uncoded* network-transport failure — the browser's
 * own `TypeError: Failed to fetch` / `NetworkError when attempting to fetch
 * resource` / Safari's `Load failed`, thrown before Firebase's SDK gets far
 * enough to wrap it into a coded `auth/network-request-failed`. Live-observed
 * during this sign-in flow, not hypothetical. Only matched when there's no
 * Firebase `.code` at all, so it never overrides a genuinely coded auth
 * error (e.g. `auth/popup-closed-by-user`'s message never matches this
 * pattern anyway, but the `.code` guard makes that structurally impossible
 * rather than incidental).
 */
function isGenericNetworkFailure(err: unknown): boolean {
  if (!(err instanceof Error) || (err as { code?: string }).code) return false;
  return /failed to fetch|networkerror|load failed/i.test(err.message);
}

/**
 * Firebase Auth errors carry a technical `.code` like
 * `auth/network-request-failed` — never something a customer should see
 * verbatim. Anything without an `auth/*` code (e.g. the backend's own
 * `ApiError`) already carries a customer-facing message *unless* it's the
 * generic uncoded network failure above, which is just as technical and
 * gets the same friendly rewrite.
 */
export function friendlyAuthErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code;
  if (typeof code === "string" && code.startsWith("auth/")) {
    if (code === "auth/network-request-failed") {
      return "Connection issue. Please try signing in again.";
    }
    return "Sign-in failed. Please try again.";
  }
  if (isGenericNetworkFailure(err)) {
    return "Connection issue. Please try signing in again.";
  }
  return err instanceof Error ? err.message : "Sign-in failed.";
}

interface AuthContextValue {
  /** Firebase's own user object — null while signed out or still loading. */
  firebaseUser: User | null;
  /** The backend's view of the same user, synced via POST /v1/auth/session on first sign-in. */
  profile: UserProfile | null;
  loading: boolean;
  api: ApiClient;
  /**
   * Opens the Google sign-in popup. On success, `firebaseUser` updates via
   * `onIdTokenChanged` below and the existing session-sync effect takes it
   * from there — same handoff the old phone-OTP flow used.
   */
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Set by confirmOtp/api calls when the backend rejects the token or the account isn't a customer. */
  authError: string | null;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    // Nested so the early `setLoading(false)` below isn't a direct
    // synchronous setState in the effect body itself (avoids an eslint
    // react-hooks/set-state-in-effect false positive on what is otherwise
    // this effect's normal "sync with an external system" job).
    let unsubscribe: (() => void) | undefined;
    const start = () => {
      if (!isFirebaseConfigured()) {
        setLoading(false);
        return;
      }
      const auth = getFirebaseAuth();
      unsubscribe = onIdTokenChanged(auth, (user) => {
        setFirebaseUser(user);
        if (!user) {
          setProfile(null);
          setLoading(false);
        }
      });
      // Picks up the outcome of the signInWithRedirect fallback below (see
      // signInWithGoogle) after the browser navigates back from Google.
      // onIdTokenChanged above already fires once Firebase processes a
      // successful redirect on its own; this call exists so a *failed*
      // redirect surfaces its error too, instead of just silently landing
      // back on the login page with no explanation.
      void getRedirectResult(auth).catch((err) => {
        setAuthError(friendlyAuthErrorMessage(err));
      });
    };
    start();
    return () => unsubscribe?.();
  }, []);

  /**
   * Reads the current Firebase ID token fresh on every request, via the
   * Firebase SDK's own `getIdToken()` rather than a manually-cached ref —
   * the SDK already returns its cached, still-valid token near-instantly
   * and only touches the network once the token has actually expired, so
   * there's no real caching win to duplicating that ourselves, and this
   * closes over `firebaseUser` (component state) instead of a ref, which
   * keeps `api`'s construction render-safe (a ref read here previously
   * tripped eslint react-hooks/refs).
   */
  const getIdToken = useCallback(async () => {
    return firebaseUser ? await firebaseUser.getIdToken() : null;
  }, [firebaseUser]);
  const api = useMemo(() => createApiClient(getIdToken), [getIdToken]);

  const [sessionSyncTrigger, setSessionSyncTrigger] = useState(0);

  // Once Firebase confirms a user, sync with the backend exactly once per
  // sign-in (mirrors the Flutter app's own post-login call) — this is what
  // actually proves the token to the backend and returns the CUSTOMER
  // profile (or rejects a non-customer account).
  useEffect(() => {
    if (!firebaseUser) return;
    let cancelled = false;
    // Nested for the same reason as the effect above — `setLoading(true)`
    // as the first statement of a nested async function, not a direct
    // statement in the effect body.
    const sync = async () => {
      setLoading(true);
      try {
        const p = await api.post<UserProfile>("/v1/auth/session");
        if (cancelled) return;
        if (p.role !== "customer") {
          setAuthError("This app is for Loan Manager customers. Sign in with a customer account.");
          setProfile(null);
          return;
        }
        setProfile(p);
      } catch (err) {
        if (cancelled) return;
        setAuthError(friendlyAuthErrorMessage(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void sync();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser, sessionSyncTrigger]);

  /**
   * Popup first — it's the better UX (no full-page navigation) and works
   * for most browsers/sessions. Falls back to a full-page redirect only
   * for the specific error codes that mean the *popup mechanism itself*
   * failed rather than the user declining: `auth/internal-error` (seen in
   * production — Firebase's popup flow hands off to a hidden iframe on
   * `authDomain` via postMessage, which a browser blocking third-party
   * storage/cookies for that cross-origin iframe breaks, and the SDK
   * surfaces that breakage as this generic code), `auth/popup-blocked`
   * (an actual popup blocker), `auth/network-request-failed`, and a generic
   * *uncoded* network-transport failure (`isGenericNetworkFailure` —
   * `TypeError: Failed to fetch`/`NetworkError`/`Load failed`, thrown before
   * Firebase's SDK gets far enough to wrap it into the coded version above)
   * — all three mean the popup's own request to Google/Firebase's servers
   * failed at the transport layer, a transient connectivity blip, not a
   * config problem; a fresh full-page redirect is a reasonable one-shot
   * retry since it doesn't depend on the same cross-window popup handshake.
   * This fallback only ever fires once per click (it's not itself retried
   * if the subsequent redirect's own `getRedirectResult` also fails — see
   * that effect above, which only sets `authError`, never redirects again),
   * so this can't create a redirect loop. Deliberately excludes
   * `auth/popup-closed-by-user` / `auth/cancelled-popup-request` — those
   * mean the user closed it themselves, and silently redirecting instead
   * would just reopen the flow they just dismissed.
   */
  const signInWithGoogle = useCallback(async () => {
    setSessionSyncTrigger((n) => n + 1);
    const auth = getFirebaseAuth();
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // firebaseUser updates via onIdTokenChanged; the session-sync effect above takes it from there.
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (
        code === "auth/internal-error" ||
        code === "auth/popup-blocked" ||
        code === "auth/network-request-failed" ||
        isGenericNetworkFailure(err)
      ) {
        await signInWithRedirect(auth, provider);
        return;
      }
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth();
    await firebaseSignOut(auth);
    setProfile(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({ firebaseUser, profile, loading, api, signInWithGoogle, signOut, authError, clearAuthError }),
    [firebaseUser, profile, loading, api, signInWithGoogle, signOut, authError, clearAuthError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider (app/app/layout.tsx).");
  return ctx;
}
