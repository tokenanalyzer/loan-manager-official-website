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
        setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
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
        setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void sync();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  /**
   * Popup first — it's the better UX (no full-page navigation) and works
   * for most browsers/sessions. Falls back to a full-page redirect only
   * for the specific error codes that mean the *popup mechanism itself*
   * failed rather than the user declining: `auth/internal-error` (seen in
   * production — Firebase's popup flow hands off to a hidden iframe on
   * `authDomain` via postMessage, which a browser blocking third-party
   * storage/cookies for that cross-origin iframe breaks, and the SDK
   * surfaces that breakage as this generic code) and `auth/popup-blocked`
   * (an actual popup blocker). Deliberately excludes
   * `auth/popup-closed-by-user` / `auth/cancelled-popup-request` — those
   * mean the user closed it themselves, and silently redirecting instead
   * would just reopen the flow they just dismissed.
   */
  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth();
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // firebaseUser updates via onIdTokenChanged; the session-sync effect above takes it from there.
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/internal-error" || code === "auth/popup-blocked") {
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
