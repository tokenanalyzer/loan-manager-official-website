"use client";

import { useState } from "react";
import { useAuth } from "@/lib/app/auth-context";

/**
 * Google-only sign-in. Mirrors the old phone-OTP form's pending/error
 * handling; success itself is handled entirely by AuthProvider's
 * onIdTokenChanged + session-sync effects, so this component only
 * triggers the popup and surfaces the result.
 */
export function GoogleSignInButton() {
  const { signInWithGoogle, authError, clearAuthError } = useAuth();
  const [pending, setPending] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  async function handleClick() {
    clearAuthError();
    setFieldError(null);
    setPending(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setFieldError(err instanceof Error ? err.message : "Could not sign in. Try again.");
    } finally {
      setPending(false);
    }
  }

  const shownError = fieldError ?? authError;
  const errorId = "google-signin-error";

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-h1 text-ink mb-1.5">Sign in</h1>
      <p className="text-body text-slate-600 mb-7">Continue with your Google account.</p>

      {shownError && (
        <p id={errorId} role="alert" className="mb-4 text-caption text-error">
          {shownError}
        </p>
      )}

      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={pending}
        aria-busy={pending}
        aria-describedby={shownError ? errorId : undefined}
        className="w-full flex items-center justify-center gap-3 rounded-md border border-line bg-surface
          text-ink font-semibold py-3.5 disabled:opacity-50 transition-opacity hover:bg-ink/[0.02]"
      >
        <GoogleGlyph className="size-5" />
        {pending ? "Signing in…" : "Continue with Google"}
      </button>
    </div>
  );
}

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.48a5.54 5.54 0 0 1-2.4 3.64v3h3.89c2.28-2.1 3.55-5.2 3.55-8.82Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.89-3c-1.08.73-2.46 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.6H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.4l4.01-3.11Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.26 6.6l4.01 3.11C6.22 6.86 8.87 4.75 12 4.75Z" />
    </svg>
  );
}
