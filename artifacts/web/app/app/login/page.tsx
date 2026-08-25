"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/app/auth-context";
import { isFirebaseConfigured } from "@/lib/app/firebase-client";
import { GoogleSignInButton } from "@/components/app/GoogleSignInButton";
import { LOAN_CATEGORIES } from "@/lib/app/constants";

/**
 * Reads `?categoryId=` so a marketing-site "Apply Now" link
 * (`/app/login?categoryId=personal`) can carry the customer's intent
 * through sign-in — once authenticated, they land directly in that
 * category's wizard instead of the dashboard, without picking it again.
 * Split out and wrapped in Suspense for the same reason as
 * `app/app/applications/new/page.tsx`'s own `?categoryId=` handling:
 * `useSearchParams` requires a Suspense boundary during prerendering.
 */
function LoginContent() {
  const { firebaseUser, profile, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const validCategoryId = categoryId && LOAN_CATEGORIES.some((c) => c.id === categoryId) ? categoryId : null;

  useEffect(() => {
    if (!loading && firebaseUser && profile) {
      router.replace(validCategoryId ? `/app/applications/new?categoryId=${validCategoryId}` : "/app");
    }
  }, [loading, firebaseUser, profile, router, validCategoryId]);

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

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}
