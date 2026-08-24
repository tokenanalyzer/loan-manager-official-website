# Customer Web App — Checkpoint (2026-08-24, end of session)

Status snapshot of the `/app/**` Customer Web App initiative. Supersedes
the 2026-08-22 checkpoint below (kept as §2 for history — nothing in it
was re-derived, only extended). Both local servers are stopped as of
this checkpoint; nothing was committed, pushed, or deployed today.
**Resume next session from §10 "Exact next step" — do not re-derive
anything above it.**

---

## 1. Headline — 2026-08-24 session

- **PDF visual rendering: root-caused and fixed.** The 2026-08-22
  checkpoint left this explicitly unverified (§5 below). It was a real
  bug, not a screenshot-tooling artifact — see §3.
- **Notifications tap-to-deep-link: implemented and live-verified.**
- **Documents-page Version History: implemented and live-verified**,
  including the multi-version (superseded-version) case.
- **Profile field-expansion: audited, confirmed large, explicitly
  deferred** — not started, per explicit instruction. See §5.
- **Sign-out redirect race: still unconfirmed** — a concrete failure
  hypothesis exists but was not reproduced live, so nothing was
  changed, per instruction to implement only confirmed gaps. See §6.

---

## 2. Prior session (2026-08-22) — kept for history, not re-derived

<details>
<summary>Full 2026-08-22 checkpoint (click to expand)</summary>

### 2.1 Headline
- Google Sign-In → Firebase → local backend session sync → `/app` dashboard: **live-verified**.
- Loan-application wizard's Documents-step gating (incl. OR-group logic) → submission: **live-verified, real Case Number issued**.
- Document Preview + Download: **live-verified for images**; **PDF upload/fetch/download byte-verified, but PDF *visual* rendering explicitly unverified**.

### 2.2 Session chronology
**A. Phone OTP → Google Sign-In (full replacement)** — removed `RecaptchaVerifier`/`signInWithPhoneNumber`/OTP flow/`PhoneOtpForm.tsx`; added `GoogleAuthProvider` + `signInWithPopup` in `lib/app/auth-context.tsx`, new `components/app/GoogleSignInButton.tsx`. Backend compatibility confirmed read-only (no backend changes). Google IdP already enabled in Firebase.

**B. `auth/internal-error` root-caused — CSP only.** `https://apis.google.com/js/api.js`'s `onerror` maps to `auth/internal-error`; `signInWithPopup` awaits it before `window.open()`. Fix: added `https://apis.google.com` to `appCsp`'s `script-src` (in `next.config.ts`), `marketingCsp` untouched.

**C. Backend CORS — investigated, NOT changed in production.** Deployed Cloud Run `CORS_ORIGIN`: `https://portal.loanmanagerapp.com,https://loanmanagerapp.com`. **Still-open gap:** `https://www.loanmanagerapp.com` missing from `CORS_ORIGIN` despite being in Firebase Authorized Domains — deliberately deferred, needs a Cloud Run env var update (still not done as of 2026-08-24, see §10).

**D. Local dev stack stood up** instead of touching production CORS — backend on `:3001` via one-off `BACKEND_PORT=3001` shell env var (`.env` on disk never edited), local Postgres on `:5432`, frontend `.env.local` (git-ignored) pointed at `http://localhost:3001/api`, `next.config.ts` `connect-src` gained `http://localhost:3001`.

**E. Applications-wizard audit → 2 bugs fixed.** Bug A: Documents step had zero gating (backend hard-rejects 409 on missing docs) — fixed via new `components/app/DocumentsChecklist.tsx` (OR-group-aware), wired into both the standalone Documents page and the wizard. Bug B: LAP's property-specific existing-loan amount was never collected — `wizard-state.ts` gained `existingLoanOutstandingAmount`, `ApplicationWizard.tsx` fixed. **Live-verified**: OR-group path tested (uploaded "Proof of Income (general)" instead of "Salary Slip", Continue unlocked correctly), full submission → `POST /v1/loan-applications → 201` → Case Number **`LM-2026-000016`**, status "Submitted".

**F. Documents-page Preview + Download implemented.** New `components/app/DocumentPreviewModal.tsx` (`DocumentPreviewModal` + reusable `useDocumentPreview()` hook, deliberately designed for Version History to reuse later — see §4 below, that reuse happened today). Images verified byte-identical + genuinely decoded; PDF fetch/download byte-verified but visual rendering left unverified — see §2.3.

### 2.3 PDF preview — as left on 2026-08-22
`<embed>` mounted correctly (right `blob:` src, `type="application/pdf"`, non-zero 640×536 dimensions) but every screenshot of the preview area came back blank, with no console errors and no error banner. Attempted `window.open()` on the blob URL to isolate — no new tab appeared in the automation tab group (a tooling limitation, same as seen with the Google OAuth popup). Could not distinguish "renders fine, just not captured by this screenshot tool" from "silently failing." No code changed — the test didn't expose a provable bug at the time.

### 2.4 Verification results (2026-08-22)
`pnpm typecheck` / `pnpm run lint` / `pnpm run build`: all ✅. `pnpm run audit`: ✅ 103 passed · 2 advisory · 0 failed.

### 2.5 Explicit statements (2026-08-22)
No production Firebase/Cloud Run/backend-source changes. No commits/pushes/deploys. Both local servers stopped at end of session.

</details>

---

## 3. Today (2026-08-24) — PDF visual rendering, root-caused and fixed

### 3.1 Root cause
`appCsp` in `next.config.ts` had no `object-src` directive and no `blob:` in `default-src`. Per the CSP spec, `object-src` (which governs `<embed>`/`<object>`) falls back to `default-src 'self'` when unset — and unlike `img-src` (which the 2026-08-22 session already had to special-case with an explicit `blob:` for the image preview to work), `'self'` does **not** implicitly cover `blob:` URLs. Chrome's PDF plugin, loaded via `<embed src="blob:...">`, was therefore silently blocked by CSP — the `<embed>` element itself mounted fine (setting a DOM attribute isn't blocked), but the actual sub-resource load was, with no console-visible CSP violation for this particular blocked-plugin case (confirmed: `read_console_messages` was empty every time, matching the 2026-08-22 checkpoint's own observation).

### 3.2 How this was isolated (ruling out the 2026-08-22 hypotheses)
1. Downloaded the actual `test-doc.pdf` bytes via the app's own "Download" button (not by extracting auth tokens) and inspected them — the PDF **does** have visible content (`BT /F1 18 Tf 20 100 Td (Synthetic test PDF) Tj ET`), ruling out "maybe it's a blank test fixture." Its xref table is also malformed (only the free-list entry, no per-object offsets) — noted as a secondary anomaly, not the cause (see §3.3).
2. Created a second synthetic PDF with unambiguous, well-formed content (a red 200×200 filled rectangle + "TEST PDF RENDER OK" text, correct xref table) and served it over a plain local HTTP server (bypassing the app and Next.js entirely). Navigating a browser tab directly to that URL rendered Chrome's full-page PDF viewer perfectly, and it screenshotted cleanly — proving the CDP screenshot tooling **can** capture Chrome's PDF viewer correctly, and that the PDF content itself was never the problem.
3. This isolated the failure to something specific to the app's `<embed>`+`blob:` combination, not the PDF, not the screenshot tool. Checked the CSP header via `curl -D -` and confirmed no `object-src` directive was being sent at all.

### 3.3 Fix
`artifacts/web/next.config.ts` — `appCsp` only (`marketingCsp` doesn't need this, no PDF preview there):
```
"object-src 'self' blob:",
"frame-src 'self' blob: https://loan-manager-india.firebaseapp.com",
```
`object-src` alone was **not** sufficient — with only that added, Chrome went from a silent blank render to an explicit "This content is blocked. Contact the site owner to fix the issue." placeholder (progress: CSP was now visibly the blocker). Chrome renders an embedded PDF viewer as an internal frame (MimeHandlerView), so `frame-src` also needed `blob:` before it worked. Both were required together.

### 3.4 Verification
With both directives live, re-tested the well-formed test PDF and the **original** `test-doc.pdf` from the 2026-08-22 checkpoint (same file, same malformed xref) — **both render their actual page content** inside the app's own preview modal, with Chrome's full PDF toolbar (page nav, zoom, thumbnail panel). The malformed xref did not matter — Chrome's PDFium reconstructs via brute-force scan regardless, as expected; it was never the blocker.

**This closes the one item the 2026-08-22 checkpoint left explicitly open. PDF preview is now full PASS**, matching images' status in the §2.3/old-§5 table above.

---

## 4. Today (2026-08-24) — Documents-page Version History (implemented)

Confirmed via read-only audit (see §7 for the full audit citations) that this was 100% unimplemented on web despite the backend endpoint, the matching frontend type, and the Flutter reference screen all already existing:
- Backend: `GET /v1/documents/:id/versions` (`apps/backend/src/documents/documents.controller.ts:147-154` → `DocumentsService.getVersionsForOwner`, `documents.service.ts:774-782`), returns newest-first (`DocumentVersionRepository.findAllByDocument` orders `versionNumber DESC`).
- Frontend type: `DocumentVersion` in `lib/app/types.ts:283-296` — already matched the DTO exactly, was simply unused.
- Flutter reference: `DocumentVersionHistoryScreen` (`apps/customer-app/lib/features/documents/document_version_history_screen.dart`) — full-screen list, version number + "Current" badge, status badge, filename, uploaded date, verification note.

**Implementation** (new file `artifacts/web/components/app/VersionHistoryModal.tsx`):
- `useVersionHistory()` hook — same `{target, open, close}` shape as the existing `useDocumentPreview()`, per the doc comment in `DocumentPreviewModal.tsx` that explicitly anticipated this reuse.
- `VersionHistoryModal` — a modal (Flutter uses a full screen; a modal matches how `DocumentPreviewModal` is already presented on web) fetching `GET /v1/documents/:id/versions` via the existing `useApiQuery` hook, rendering each version's number, a "· Current" suffix when `supersededAt === null`, its `DocumentStatusBadge`, filename, formatted upload timestamp, and verification note when present. Loading/error/empty states reuse the existing `PageLoading`/`PageError`/`EmptyState` components.
- Wired into `DocumentsChecklist.tsx`: each uploaded document row gained a "History" text link (same style as the existing "Replace"/"Delete" links), opening the modal for that document's id.

**Live-verified** against the local backend:
- Single-version document → modal shows "Version 1 · Current", correct status badge, filename, upload timestamp.
- Replaced that same document (via the existing "Replace" flow, `POST /v1/documents` with a new file for the same slot) → modal now shows **two** entries, newest first: "Version 2 · Current" (the new file) and "Version 1" (no "Current" suffix — correctly identified as superseded via `supersededAt !== null`).
- No console errors, no CSP issues.

---

## 5. Today (2026-08-24) — Profile field-expansion: audited, deferred

Read-only audit confirmed a real gap, but a large one — **explicitly deferred to a future session**, not started:
- Backend `UpdateCustomerProfileDto` (`apps/backend/src/customers/dto/update-customer-profile.dto.ts:26-320`) supports 45 optional fields across identity, address, employment, existing-obligations/balance-transfer, bank, nominee, and references.
- Flutter's `profile_edit_screen.dart` (`apps/customer-app/lib/features/profile/profile_edit_screen.dart:1-893`) covers ~38 of those 45 across 8 sections.
- Web's `app/app/profile/page.tsx:29-151` currently edits only **8 fields** (`dateOfBirth`, `monthlyIncome`, `addressLine1/city/state/postalCode`, `bankAccountHolderName`, `bankIfscCode`); `fullName`/`mobileNumber` are read-only display; **~30 fields across 6+ sections** (KYC — PAN/Aadhaar, gender, marital status, parents' names; full address; employment; bank account number; nominee — 3 fields; 2 references — 6 fields) have **no UI at all**, not even read-only.

This is not a small additive fix — it's most of a new multi-section form. Per explicit instruction, left untouched this session. **Next session should scope this explicitly before starting** (build all sections at once vs. prioritize a subset — e.g. KYC + bank first, since those look highest-value for underwriting).

---

## 6. Today (2026-08-24) — Sign-out redirect race: still unconfirmed, untouched

Read-only audit constructed a **plausible but unreproduced** failure hypothesis:
- `signOut()` (`lib/app/auth-context.tsx:130-134`) doesn't redirect itself — redirect is reactive, via `useAuthGuard`'s effect (`lib/app/use-auth-guard.ts:19-24`), which redirects to `/app/login` once `onIdTokenChanged` reports `firebaseUser === null`.
- Separately, `useSessionExpiredHandler` (`use-auth-guard.ts:30-39`) redirects to `/app/session-expired` — whose copy says "you've been signed out... for your security" — whenever any in-flight/late API call's token read resolves `null` post-signout and gets a 401.
- **Hypothesized race:** both redirects call `router.replace()` independently and asynchronously. If a stale/queued request 401s in the same tick window as the auth-guard's own redirect, a customer who deliberately clicked "Sign out" could land on the misleading "session expired" page instead of a clean login page.
- **Not confirmed** — no reproduction steps exist, and this needs live reproduction (e.g., deliberately trigger sign-out while a request is in flight) before it should be treated as a bug to fix. Per instruction to implement only confirmed gaps, **nothing was changed**. Next session: attempt to reproduce first; if it doesn't reproduce, this can likely be closed as a non-issue.

---

## 7. Read-only audit citations (backing §4–§6, for anyone picking this up cold)

Full audit was run against `artifacts/web` (this repo) plus `apps/backend` and `apps/customer-app` in the separate `loan-manager` repo (`C:\Users\Administrator\Documents\GitHub Projects\loan-manager`). Notifications audit (informs §8's implementation, already shipped — kept here for the citation trail):
- Backend: `NotificationEntity.relatedEntityType`/`relatedEntityId` (`apps/backend/src/database/entities/notification.entity.ts:29-35`, free-form string, no enum), exposed via `NotificationResponseDto` (`apps/backend/src/notifications/dto/notification-response.dto.ts:1-29`).
- Flutter: `navigateToNotificationTarget` (`apps/customer-app/lib/core/notifications/notification_deep_link.dart:15-30`) — switches on `relatedEntityType`: `loan_application` → loan detail route, `document` → documents list, `customer_profile` → profile.
- Web (pre-fix): `AppNotification` type already had the fields (`lib/app/types.ts:299-306`), fetched and typed but unused — `onClick` only called `markAsRead`, no navigation (`app/app/notifications/page.tsx`, pre-2026-08-24).

(Profile and sign-out citations are inline in §5/§6 above.)

---

## 8. Today (2026-08-24) — Notifications tap-to-deep-link (implemented)

**Gap confirmed** (see §7): `AppNotification.relatedEntityType`/`relatedEntityId` were already fetched and typed but never used on click.

**Implementation** (`artifacts/web/app/app/notifications/page.tsx`):
- `notificationTargetPath()` — mirrors Flutter's `navigateToNotificationTarget` switch: `loan_application` → `/app/applications/${relatedEntityId}` (route confirmed to exist: `app/app/applications/[id]/page.tsx`), `document` → `/app/documents`, `customer_profile` → `/app/profile`, anything else → no navigation.
- `handleNotificationClick()` — marks the notification read (existing behavior, unchanged) **and** navigates via `useRouter()` if a target path resolves.

**Live-verified** against the local backend: seeded one synthetic test notification directly in the local dev Postgres (`notifications` table — safe, local-only test data, immediately deleted after the test; no backend/production data touched) with `relatedEntityType: 'loan_application'`, `relatedEntityId` pointing at the existing `LM-2026-000016` application (id `547d0ca0-4c8b-45ec-b1fa-cac57d087906`). Clicked it in the UI:
- Navigated to exactly `/app/applications/547d0ca0-4c8b-45ec-b1fa-cac57d087906`, page rendered correctly ("Personal Loan", "LM-2026-000016", "Submitted").
- Returning to `/app/notifications` confirmed the notification was also marked read (unread dot and highlight gone) — both effects of the click fired correctly.

---

## 9. Verification results — today's final state, all green

| Check | Result |
|---|---|
| `pnpm typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed (same baseline as 2026-08-22 — new components didn't introduce new advisories/failures) |
| `pnpm run build` | ✅ clean production build |
| Local backend boot | ✅ Firebase Admin initialized, DB connected, all routes mapped |
| Local Postgres test-notification seed/cleanup | ✅ inserted for verification, then deleted — confirmed zero residual rows |

---

## 10. Exact next step to resume next session

1. **Profile field-expansion** (§5) — the largest remaining item. Scope it explicitly first: build all ~30 missing fields across 6 sections at once (mirroring Flutter's `profile_edit_screen.dart`), or prioritize a subset (KYC + bank suggested as highest-value). Read-only audit citations are in §5 — no need to re-audit, just re-read `update-customer-profile.dto.ts:26-320` and `profile_edit_screen.dart:1-893` for the exact field list before implementing.
2. **Sign-out redirect race** (§6) — attempt live reproduction (trigger sign-out with a request in flight) before deciding whether it's a real bug. Do not fix blind.
3. **Production CORS gap** (§2.2.C, still open) — `https://www.loanmanagerapp.com` missing from Cloud Run's `CORS_ORIGIN`, despite being in Firebase Authorized Domains. Deliberately deferred since 2026-08-22, still not done — needs a deliberate Cloud Run env var update when ready.
4. **`.env.local` still points at the local backend** (`http://localhost:3001/api`) — decide when to point it back at the production API base URL. Deliberately deferred since 2026-08-22.
5. Whenever ready to ship any of today's or the 2026-08-22 session's work: commit in properly grouped logical commits — **nothing has been staged or committed across either session**, per explicit instruction both times.

---

## 11. How to resume the local dev stack next session

Both processes were stopped at the end of this session. To get back to today's exact tested state:

```
# Backend (from apps/backend in the main loan-manager repo)
BACKEND_PORT=3001 pnpm run dev

# Frontend (from artifacts/web in this repo) — rebuild first, code changed since the last build
pnpm run build
pnpm run start
```
Frontend on `http://localhost:3000`, backend on `http://localhost:3001`. `.env.local` already points the frontend at the local backend — no changes needed there.

---

## 12. Explicit statements

- **Production Firebase Console: no changes**, either session.
- **Production Cloud Run backend: no changes.** `CORS_ORIGIN` unchanged (its gap is still open, see §10.3).
- **`apps/backend/.env`: no changes** — local backend ran with a shell-level `BACKEND_PORT=3001` override only, both sessions.
- **Backend source code (main monorepo): no changes** — read-only investigation only.
- **Local Postgres:** one synthetic test notification row was inserted and then deleted, purely to verify the deep-link feature end-to-end (no legitimate customer data exists to trigger a real notification in this dev DB — see §8). No other rows touched. A synthetic PAN Card test document was also replaced with a second synthetic version (`test-doc-v2.png`) to verify multi-version history — this is itself synthetic test data from the 2026-08-22 session, so no real data was affected; the local dev DB now legitimately has 2 versions on that one document, which is expected and fine to leave as-is.
- **No commits, no pushes, no deploys**, either session.
- **Both local servers (frontend :3000, backend :3001) stopped** as of this checkpoint.
- **Nothing was deleted, reset, reverted, stashed, or discarded** from the working tree. `git status --short` is unchanged in shape from every checkpoint since 2026-08-22 (39 unstaged tracked changes + 28 staged tracked changes + 5 untracked paths = 72 lines), confirming nothing outside the intended files was touched — see `git status --short` / `git diff --stat` for the live numbers, not reproduced verbatim here since they're identical in shape to the 2026-08-22 checkpoint's own §9 (only `next.config.ts`'s diff grew by today's CSP fix, and the untracked `components/app/`/`app/app/` dirs now include today's new/edited files).
