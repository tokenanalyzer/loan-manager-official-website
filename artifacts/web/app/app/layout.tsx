import type { Metadata } from "next";
import { AuthProvider } from "@/lib/app/auth-context";
import { AppShell } from "@/components/app/AppShell";

/**
 * The authenticated customer Web App's own shell — a sibling route tree to
 * `app/(marketing)/`, not nested under it. Every page here is authenticated
 * (except /app/login and /app/session-expired, handled by `AppShell`
 * itself) and must never be indexed.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppShell>{children}</AppShell>
    </AuthProvider>
  );
}
