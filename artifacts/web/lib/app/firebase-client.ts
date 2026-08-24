import { getApps, initializeApp, type FirebaseOptions } from "firebase/app";
import { getAuth, browserLocalPersistence, setPersistence } from "firebase/auth";

/**
 * The ONLY file in this repository allowed to import `firebase/app` or
 * `firebase/auth`. Enforced by the scoped audit check in scripts/audit.mjs
 * (§7 Engineering) — every other `/app/**` module must go through
 * `auth-context.tsx` instead of importing Firebase directly.
 *
 * `firebase-admin` (server-only, used by app/actions.ts for the marketing
 * enquiry form's Firestore write) is a completely separate SDK — nothing
 * here ever touches it, and nothing here ever runs on the server.
 *
 * Config is public by design (Firebase's web config is not a secret; the
 * real security boundary is the backend's `FirebaseAuthGuard` validating
 * the ID token — see docs in `lib/app/api-client.ts`), so every value is
 * read from `NEXT_PUBLIC_*` env vars.
 */
const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

/**
 * Lazy singleton — never initialized at module load, only when `/app/**`
 * actually mounts and calls this. Avoids touching Firebase at all from any
 * marketing page that happens to share a bundle boundary.
 */
export function getFirebaseAuth() {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase Web config is missing (NEXT_PUBLIC_FIREBASE_* env vars). " +
        "Register a Web app for the loan-manager-india Firebase project and set them.",
    );
  }
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  const auth = getAuth(app);
  // SDK-managed persistence only — never a manually stored token, per the
  // security rules this app is built under.
  void setPersistence(auth, browserLocalPersistence);
  return auth;
}
