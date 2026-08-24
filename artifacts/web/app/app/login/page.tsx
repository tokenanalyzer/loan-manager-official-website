"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/app/auth-context";
import { isFirebaseConfigured } from "@/lib/app/firebase-client";
import { GoogleSignInButton } from "@/components/app/GoogleSignInButton";

export default function LoginPage() {
  const { firebaseUser, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && firebaseUser && profile) {
      router.replace("/app");
    }
  }, [loading, firebaseUser, profile, router]);

  if (!isFirebaseConfigured()) {
    return (
      <div className="w-full max-w-sm text-center">
        <h1 className="text-h1 text-ink mb-2">Sign-in unavailable</h1>
        <p className="text-body text-slate-600">
          The customer app isn&apos;t configured in this environment yet. Please try again later.
        </p>
      </div>
    );
  }

  return <GoogleSignInButton />;
}
