"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuthGuard } from "@/lib/app/use-auth-guard";
import { LOAN_CATEGORIES } from "@/lib/app/constants";
import { PageLoading } from "@/components/app/PageStates";
import { ApplicationWizard } from "@/components/app/wizard/ApplicationWizard";
import { cn } from "@/lib/utils";

function CategoryPicker({ onSelect }: { onSelect: (categoryId: string) => void }) {
  return (
    <div>
      <h1 className="text-h1 text-ink mb-1.5">What kind of loan?</h1>
      <p className="text-body text-slate-600 mb-7">Choose a category to see the right questions for it.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LOAN_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.id)}
            className={cn(
              "text-left rounded-lg border border-line bg-surface p-5",
              "hover:border-blue-500/30 hover:-translate-y-0.5 transition-[transform,border-color] shadow-sm",
            )}
          >
            <p className="text-body font-semibold text-ink">{category.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Reads `?categoryId=` so the Home dashboard's loan-category hero
 * carousel can deep-link straight into a category's wizard (mirrors the
 * Flutter app's `/loans/apply?categoryId=X` route). Split out from the
 * page component and wrapped in Suspense because `useSearchParams` opts
 * a component into client-side-only rendering during prerendering —
 * without the boundary `next build` fails with "should be wrapped in a
 * suspense boundary".
 */
function NewApplicationContent() {
  const { ready } = useAuthGuard();
  const searchParams = useSearchParams();
  const initialCategoryId = searchParams.get("categoryId");
  const [categoryId, setCategoryId] = useState<string | null>(
    initialCategoryId && LOAN_CATEGORIES.some((c) => c.id === initialCategoryId) ? initialCategoryId : null,
  );

  if (!ready) return <PageLoading />;
  if (!categoryId) return <CategoryPicker onSelect={setCategoryId} />;
  return <ApplicationWizard categoryId={categoryId} />;
}

export default function NewApplicationPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <NewApplicationContent />
    </Suspense>
  );
}
