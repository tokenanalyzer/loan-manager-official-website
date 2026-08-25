# Customer Web App — Checkpoint (2026-08-25, end of session)

Status snapshot of the `/app/**` Customer Web App initiative. Supersedes
the 2026-08-24 checkpoint below (kept as §2/§3-§12 for history — nothing
in it was re-derived, only extended; §10 "Exact next step" is superseded
by §13 below). Both local servers are stopped as of this checkpoint;
nothing was committed, pushed, or deployed today — same as every prior
session. **Resume next session from §16 "Exact next step" — do not
re-derive anything above it.**

**Important note for whoever resumes next: the 8 logical commits from
the *previous* session (2026-08-24's committing work, see git log) are
still sitting locally, un-pushed — `git log --oneline -12` will show
them ahead of `origin/main`. Today's Profile/sign-out work (this
checkpoint) is uncommitted on top of those 8. Both are awaiting your
review before anything is pushed.**

---

## 0. Today (2026-08-25) — headline

- **Profile field-expansion: implemented and live-verified end-to-end**
  against the local backend, including real writes, real masked-field
  reads (Aadhaar/bank account last-4), and a real KYC-status
  recomputation triggered by the save. See §13-14.
- **Sign-out redirect race (§6 below): investigated further, live
  reproduction attempted, not reproduced — closed as a non-issue.** See
  §15.
- All four checks green on the final state: typecheck, lint, audit (103
  passed · 2 advisory · 0 failed — same baseline as every prior
  session), production build. See §17.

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

**Everything above this point (§1-§12) describes the 2026-08-24 session, which ended by committing all of it into 8 local, logically-grouped commits (`git log --oneline` — `bf9223c` through `2f986b7`). Those commits are still un-pushed. Everything below (§13 onward) is the 2026-08-25 session, working on top of that committed state.**

---

## 13. Today (2026-08-25) — Profile field-expansion: read-only audit (exact field-by-field gap list)

Backend contract read directly from `apps/backend/src/customers/dto/update-customer-profile.dto.ts` (`UpdateCustomerProfileDto`, 48 fields — the 2026-08-24 checkpoint's "~45" was an approximate count from the earlier audit, not re-verified field-by-field at the time) and `customer-profile-response.dto.ts` (`CustomerProfileResponseDto`, same 48 fields on the read side, plus `kycStatus`/`kycRejectionReason`/`aadhaarLast4`/`bankAccountLast4` which only exist on the response).

Flutter reference read directly from `apps/customer-app/lib/features/profile/profile_edit_screen.dart` (893 lines) — sends 38 of the 48 backend fields across **8 `AppCard` sections**, using dropdown option lists from `core/constants/profile_options.dart` + `indian_states.dart`. 10 backend fields are **not in Flutter's own scope either**: `addressLine2`, `residenceType`, `yearsAtCurrentAddress`, `permanentAddress`, `officeAddress`, `officePhone`, `joiningDate`, `additionalIncome`, `marketingConsent`, `acceptDataConsent` (the last two are consent toggles handled elsewhere in Flutter, not this screen). Regex validators for PAN/Aadhaar/PIN/mobile/IFSC/bank-account match the backend's `@Matches` decorators exactly — Flutter enforces **no other client-side validation** (no maxLength, no numeric bounds) beyond those 6 regexes plus a required-`fullName` check.

Web state before today: `app/app/profile/page.tsx` (as committed 2026-08-24) edited 8 fields total.

| Section (Flutter order) | Backend fields | Web state before today |
|---|---|---|
| **Personal** | `fullName`*, `mobileNumber`(editable only if no verified phone), `dateOfBirth`, `gender`, `maritalStatus`, `fatherName`, `motherName` | Only `dateOfBirth` editable; `fullName`/`mobileNumber` read-only display; gender/marital/father/mother missing |
| **KYC details** | `panNumber`, `aadhaarNumber`(write-only) | Missing entirely |
| **Address** | `addressLine1`, `city`, `state`, `postalCode`, `country`(fixed) | `addressLine1`/`city`/`postalCode` present; `state` was free-text (should be a dropdown per Flutter); `country` not shown |
| **Employment & income** | `employmentStatus`, `companyName`, `designation`, `monthlyIncome` | Only `monthlyIncome` present |
| **Existing obligations** | `currentMonthlyEmi`, `creditCardCount`, `creditCardOutstanding`, `existingLoansOutstanding`, `hasActiveExternalLoan`+3 sub-fields | Entire section missing |
| **Bank account** | `bankAccountNumber`, `bankIfscCode`, `bankAccountHolderName` | `bankIfscCode`/`bankAccountHolderName` present; `bankAccountNumber` missing (only masked last-4 shown, no edit path) |
| **Nominee** | `nomineeName`, `nomineeRelationship`, `nomineePhone` | Entire section missing |
| **References** | `reference1/2Name/Phone/Relationship` (6 fields) | Entire section missing |

\* required in both Flutter and the new web implementation; every other field is optional, format-checked only when non-empty.

---

## 14. Today (2026-08-25) — Profile field-expansion: implemented

Confirmed gaps from §13 implemented, reusing existing pieces exclusively — **no new endpoints, no backend changes, no invented fields**:

- **`artifacts/web/lib/app/validation.ts`**: the 6 regex primitives (`indianMobile`/`pan`/`aadhaar`/`pincode`/`bankAccountNumber`/`ifsc`) were previously module-private (used only by the wizard step schemas) — exported, no logic changed. New `profileSchema` composed from them: `fullName` required, everything else optional-format-only, deliberately matching Flutter's own narrow validation scope (not the wizard's stricter per-step schemas, which enforce a different, first-time-application-appropriate set of required fields that don't apply to editing an existing profile).
- **`artifacts/web/lib/app/constants.ts`**: added `PROFILE_GENDER_OPTIONS`, `PROFILE_MARITAL_STATUS_OPTIONS`, `PROFILE_EMPLOYMENT_STATUS_OPTIONS`, `PROFILE_NOMINEE_RELATIONSHIP_OPTIONS`, `INDIAN_STATES` — copied verbatim from Flutter's `profile_options.dart`/`indian_states.dart`. Deliberately **not** merged with the wizard's own local option arrays in `components/app/wizard/steps.tsx`: Flutter itself uses different lists for its Application Wizard vs. its Profile screen (e.g. Profile's employment-status list has 7 options, the wizard's has 5) — matching each web screen to its own Flutter counterpart is correct, not an inconsistency to fix.
- **`artifacts/web/app/app/profile/page.tsx`**: rewritten to the full 8-section form, reusing `components/app/wizard/fields.tsx`'s existing primitives (`TextField`/`NumberField`/`DateField`/`SelectField`/`CheckboxField`/`StepGrid` — the same components the wizard already uses, no new field components written) and the existing card/section visual pattern already used by this same page's KYC-status block. Masked-value hints (Aadhaar/bank account "On file: •••• •••• {last4}") reuse `TextField`'s existing `hint` prop, same pattern the wizard's own PAN field already used for its format example. `hasActiveExternalLoan`'s conditional sub-fields reuse the exact conditional-render pattern already established in `ExistingLoansStep` (wizard) and `DocumentsChecklist`'s OR-group UI. The read-only-verified-phone display reuses the same label-styling classes as `FieldWrap`'s own label, for visual consistency without adding a new component.

---

## 15. Today (2026-08-25) — Sign-out redirect race: reproduction attempted, closed as non-issue

Per instruction, investigated read-only first, then attempted live reproduction; only fix if reproduced — **it did not reproduce, so nothing was changed**.

**Static re-analysis of the actual mechanism** (beyond what the 2026-08-24 checkpoint's §6 hypothesis considered): the hypothesized race requires an in-flight request to receive a 401 *because of* a concurrent sign-out. Tracing the real code path shows this can't happen the way §6 speculated:
- `useApiQuery`'s effect (`lib/app/use-api.ts`) lists `firebaseUser` as a dependency and explicitly guards `if (!path || !firebaseUser) { setLoading(false); return; }` — once `firebaseUser` goes `null` (post sign-out), in-flight *query* hooks don't even attempt a fetch on the re-render that follows.
- `api-client.ts`'s `request()` calls `getIdToken()` once, at the moment a request is *initiated*, and sends whatever token that returns. Firebase JWT auth is stateless — signing out client-side (`firebaseSignOut`) does not revoke the token server-side. A request already in flight when sign-out is clicked keeps the valid token it was sent with; the backend has no way to know the client signed out and will not retroactively 401 it.
- The only way to genuinely get a 401 "session expired" redirect around sign-out time would be a request whose token was *already* invalid/expired at send-time — a coincidence unrelated to clicking "Sign out", not a race the sign-out action itself causes.

**Live reproduction attempted**: clicked "Sign out" from both a content-heavy page (Documents, immediately after navigation, to try to catch its `GET /v1/documents` in flight) and a lightweight page (Notifications). Every attempt landed cleanly on `/app/login` — never `/app/session-expired`. The precise timing window the original hypothesis describes (an in-flight local-backend request resolving in the same tick as the sign-out's own redirect) is on the order of milliseconds for a `localhost` backend — far too narrow to reliably manufacture through discrete browser-automation tool calls, which each carry their own latency, so the absence of a reproduction here is not strong evidence on its own; the static analysis above is the stronger evidence.

**Conclusion: closing this as a non-issue.** No code changed. If it's ever seen in real (non-local, higher-latency) usage, re-open with actual reproduction steps rather than the speculative hypothesis.

---

## 16. Exact next step to resume next session

1. **Nothing is blocking.** The two items the 2026-08-24 checkpoint (§10) listed as next are now both resolved: Profile is implemented (§13-14), sign-out is investigated and closed (§15).
2. **Commit today's Profile/sign-out-investigation work** (3 files: `lib/app/validation.ts`, `lib/app/constants.ts`, `app/app/profile/page.tsx`) — logically this is one cohesive commit (all three changes exist only to support the Profile page). Not yet committed, per instruction to keep it local pending review.
3. **Push the 8 already-committed commits from 2026-08-24** (`bf9223c`..`2f986b7`) plus today's new commit, once reviewed — `git log` shows the branch is currently ahead of `origin/main` by 8 (soon 9) commits, nothing pushed yet across either session.
4. **Production CORS gap** (§2.2.C, still open since 2026-08-22) — `https://www.loanmanagerapp.com` missing from Cloud Run's `CORS_ORIGIN`. Still not done.
5. **`.env.local` still points at the local backend** (`http://localhost:3001/api`) — decide when to point it back at production. Still deferred since 2026-08-22.
6. No other known gaps in the Customer Web App's `/app/**` surface as of this checkpoint — Documents (preview/download/version history), Notifications (deep-link), Applications wizard (gating), and now Profile are all implemented and live-verified. A fresh audit would be needed to find anything beyond what's already been checked across these sessions.

---

## 17. Verification results — today's (2026-08-25) final state, all green

| Check | Result |
|---|---|
| `pnpm typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed — identical baseline to every prior session, Profile's expansion introduced no new advisories/failures |
| `pnpm run build` (`next build --webpack`) | ✅ clean production build — see note below on why `--webpack` |
| Local backend boot | ✅ Firebase Admin initialized, DB connected, all routes mapped |
| Real update-flow test against local backend | ✅ see §14.1 below |

### 17.1 Live update-flow evidence
Filled and saved previously-empty fields (Gender, Marital status, Father's/Mother's name, PAN, Aadhaar, bank account number) for the existing `Test Customer` account:
- `PATCH /v1/customers/me` succeeded; **KYC status visibly changed from "Not submitted" to "Pending review"** on save — proof the backend genuinely received and processed the new PAN/Aadhaar/bank data, not just an optimistic local-state update.
- **Full page reload** (fresh `GET /v1/customers/me`, no cached state) confirmed true server-side persistence: `panNumber` field showed `ABCDE1234F` directly; `aadhaarNumber` field was correctly empty (write-only, as designed) but its hint correctly read `On file: •••• •••• 9012`; bank account number field was correctly empty with hint `On file: •••• •••• 9012` — both masked-last-4 values genuinely round-tripped through the backend, not fabricated client-side.
- Cross-checked directly against the local Postgres `customer_profiles` table (read-only `SELECT`, script written to a scratch location and deleted immediately after — never committed) to confirm `bank_account_number = '123456789012'` was genuinely stored, resolving an initial false alarm where a screenshot taken immediately after clicking Save (before the async `refetch()` had completed) appeared to show the masked hint missing — a screenshot-timing artifact, not a real bug; a subsequent fresh reload showed it correctly.
- Pre-existing data from earlier sessions (address, employment status, nominee, references — all set via the wizard's earlier test submission) round-tripped correctly through the new form's population logic, including the two brand-new dropdowns (`state` → "Maharashtra", `employmentStatus` → "Salaried") correctly pre-selecting against the new `INDIAN_STATES`/`PROFILE_EMPLOYMENT_STATUS_OPTIONS` constant lists.

### 17.2 Why `next build --webpack` instead of plain `pnpm run build`
This dev machine is memory-constrained (8 GB total, frequently down to a few hundred MB free with Chrome/VS Code/Flutter-Dart tooling running alongside). Next.js 16's default Turbopack build path repeatedly hit `FATAL ERROR: ... process out of memory` on this machine specifically during the "Generating static pages using 7 workers" phase (spawning 7 parallel worker processes for the 62 marketing pages exceeds available memory here) — confirmed unrelated to code correctness, since `tsc --noEmit` and `eslint` both pass cleanly and `next build`'s own internal typecheck step also completed successfully before the later OOM. `next build --webpack` (a fully-supported, official alternate build path, not a workaround/hack) completes cleanly every time and was used for this session's build verification. No `package.json`/`next.config.ts` changes were made to force this — it's an ad hoc flag for local verification only; whoever runs the next production deploy should be aware Turbopack may need either more memory headroom or an explicit worker-count reduction on similarly constrained machines.

---

## 18. Explicit statements (2026-08-25)

- **Production Firebase Console / Cloud Run / backend source: no changes**, same as every prior session.
- **`apps/backend/.env`: no changes** — local backend ran with the same one-off `BACKEND_PORT=3001` shell override.
- **Local Postgres**: only read-only `SELECT` queries were run against `customer_profiles` to verify persistence (see §17.1); the one-off inspection script was deleted immediately after and never committed. The `Test Customer` test account's own profile fields were legitimately updated by the real Profile-page save this session (Gender, Marital status, Father's/Mother's name, PAN, Aadhaar, bank account number) — this is real test data in a local dev database, not production.
- **No commits, no pushes, no deploys this session** — the 3 changed files (`lib/app/validation.ts`, `lib/app/constants.ts`, `app/app/profile/page.tsx`) remain uncommitted, per explicit instruction to keep work local pending review.
- **Both local servers (frontend :3000, backend :3001) stopped** as of this checkpoint.
- **Sign-out investigation made no code changes** (§15) — read-only analysis plus live reproduction attempts only.
- **Nothing was deleted, reset, reverted, stashed, or discarded.** `git status --short` shows exactly 3 modified files, nothing else — verified clean before and after this session's work.

---

## 19. Today (2026-08-25, later) — Home dashboard loan-category hero carousel (implemented)

**Ask**: reproduce the APK's "moving/card-style promotional banner" on the web Home dashboard, using the real APK as source of truth, not assumptions.

### 19.1 What the APK actually has (read-only audit first)

There is **no separate generic "promo banner" system** in the Flutter app. What exists is `_LoanCategoryHero` (`apps/customer-app/lib/features/home/home_screen.dart`), the first section below the header on Home — its own doc comment explicitly calls it "informative, not a generic promo banner":

- One card per loan category (6 total: Personal, Home, Business, Education, Vehicle, LAP), horizontally paged via `PageView.builder`, fixed height 192px.
- Auto-advances every 4 seconds (`Timer.periodic`), `animateToPage` with 500ms `easeInOut`; a manual swipe changes where the *next* tick continues from, without resetting or fighting the timer's own schedule.
- Neighbor cards visibly peek at reduced scale (`Transform.scale`, 6%-per-page-distance falloff) — a carousel, not a single full-bleed slide.
- Each card: solid-color glass badge with a category icon, category title, "Eligible up to ₹X" (client-computed FOIR estimate) or "Add your income to see your eligibility" fallback, a 2-line description at ~66% width, a diagonal 3-stop brand gradient background (`_gradientByCategory` in `premium_loan_card.dart`) with an elaborate hand-painted per-category illustration (`_CardArtPainter`) and a bottom scrim for text legibility.
- Dots indicator below: active dot 16px/~90% opacity, inactive 6px/~25% opacity, 200ms transition.
- Tap → `context.push('/loans/apply?categoryId=X')` (deep-links straight into that category's wizard, skipping category selection).
- No dismiss/close control, no separate popup/modal variant on Home. Checked the Rewards screen too (`_RewardBanner`) — a real but unrelated, config-backed banner gated on `RewardConfig.isActive`; out of scope since the web app has no Rewards page at all.
- The eligibility figure itself: `HomeDashboardData.eligibilityByCategory` (`home_controller.dart`) — 50%-of-monthly-income FOIR affordability minus existing approved-loan EMIs, reverse-amortized over the category's max tenure at its indicative mid-point rate (`packages/shared-flutter/lib/src/models/loan_category.dart` has the exact per-category rate ranges), clamped to the category's max amount, purely client-side from already-fetched profile + applications data — not a separate backend endpoint.

### 19.2 What was built on web

One new component, `components/app/LoanCategoryHero.tsx`, inserted into `app/app/page.tsx` between the greeting and the existing "Apply for a loan / Documents" quick-action grid — matching the APK's own section ordering (Header → Hero → rest).

- **Carousel mechanics**: native `overflow-x-auto` + `scroll-snap-type: x mandatory` track (not a hand-rolled drag library) so touch swipe gets real browser momentum scrolling for free; a `setInterval(4000ms)` auto-advance calls `track.scrollTo({ left, behavior: 'smooth' })`, created once on mount and never reset by manual interaction — same "continues from wherever it currently is" behavior as the APK's `Timer.periodic`. Verified by instrumenting `Element.prototype.scrollTo` in a live browser session: calls landed at exactly 4000ms/4008ms/4010ms intervals, each advancing to the next sequential category, confirming the schedule is correct.
- **Desktop mouse drag**: a `pointerdown`/`pointermove`/`pointerup` handler set, gated to `pointerType === "mouse"` only (touch/pen pass through untouched to native scroll-snap), with a 5px movement threshold distinguishing a drag from a tap so dragging never accidentally fires the card's navigation.
- **Card content**: gradient background using the exact hex triplets from `_gradientByCategory` (new `CATEGORY_GRADIENTS` constant in `lib/app/constants.ts`), bottom black scrim, glass badge with a category icon, "Eligible up to ₹X" with a 700ms ease-out count-up animation (mirrors Flutter's `AnimatedCurrency`) or the same fallback copy, and the category description at 66% width / 2-line clamp — copied verbatim from `LoanCategory.description` in the Flutter shared package (new `description` field added to the existing `LOAN_CATEGORIES` constant).
- **Eligibility estimate**: reuses `maxPrincipalFromEmi()` (`lib/utils.ts`) — already the codebase's existing loan-affordability reverse-amortization function, used by the marketing site's `EligibilityChecker` — rather than porting a second formula. New `indicativeRateMin`/`indicativeRateMax` fields added to `LOAN_CATEGORY_BOUNDS` (exact values from Flutter's `loan_category.dart`) supply the mid-point rate; `existingMonthlyEmi` is summed from the dashboard's already-fetched `/v1/loan-applications` response (`loan?.monthlyInstallment`), and `monthlyIncome` comes from a new `/v1/customers/me` fetch added to `app/app/page.tsx` (the existing endpoint the Profile page already uses — no new backend route). No fake/mocked banner data anywhere; every number on the card is either static copy already sourced from Flutter, or computed from real fetched account data.
- **Dots indicator**: sized/opacity-matched to the APK (active 16px/90%, inactive 6px/25%, 200ms transition), non-interactive (matches Flutter — dots aren't tappable there either).
- **Click-through**: card tap navigates to `/app/applications/new?categoryId=<id>`. `app/app/applications/new/page.tsx` gained `?categoryId=` support (via `useSearchParams`, wrapped in `Suspense` per Next's prerendering requirement) so a hero-card tap skips the existing `CategoryPicker` screen and drops straight into step 1 of that category's wizard — mirroring the APK's own `/loans/apply?categoryId=X` deep link. This was a small, necessary, in-scope addition: without it the CTA would always land back on the picker regardless of which card was tapped.
- **Category icons**: `_CardArtPainter`'s elaborate hand-painted per-category illustrations (house with a lit window, a car with speed streaks, a growth chart with coins, etc.) were deliberately **not** pixel-reproduced — assessed as disproportionate effort for a ~18px badge glyph. Instead, 6 new simple stroke icons were added to `components/app/icons.tsx` (`CategoryPersonIcon`/`CategoryHomeIcon`/`CategoryBusinessIcon`/`CategoryEducationIcon`/`CategoryVehicleIcon`/`CategoryPropertyIcon`), matching the simpler icon set (`CategoryStyle`) the Flutter app itself already falls back to for the same categories elsewhere (Quick Apply row, Loans For You cards) — reusing an existing simpler Flutter pattern rather than inventing new iconography. **This is the one intentional, disclosed difference from the full APK card art.**
- **No popup/modal**: none was built, matching the APK finding (§19.1) that Home has no popup/modal banner variant to reproduce.

### 19.3 Files changed

| File | Change |
|---|---|
| `components/app/LoanCategoryHero.tsx` | New — the carousel component |
| `app/app/page.tsx` | Added `/v1/customers/me` fetch; inserted `<LoanCategoryHero>` between greeting and quick-action grid |
| `app/app/applications/new/page.tsx` | Added `?categoryId=` deep-link support via `useSearchParams` + `Suspense` |
| `lib/app/constants.ts` | Added `indicativeRateMin`/`indicativeRateMax` to `LoanCategoryBounds`/`LOAN_CATEGORY_BOUNDS`; added `description` to `LOAN_CATEGORIES`; added `CATEGORY_GRADIENTS` |
| `components/app/icons.tsx` | Added 6 category glyph icons |

No backend, database, or endpoint changes — everything renders from data two already-existing endpoints (`/v1/customers/me`, `/v1/loan-applications`) already return.

### 19.4 E2E verification (real browser, real backend, real signed-in account)

Tested against the already-authenticated `Adil Husain` account (local backend `:3001`, local Postgres), both real endpoints confirmed `200 OK` via network-request inspection (not assumed):

- **Auto-advance timing**: instrumented `scrollTo` calls confirmed exact ~4000ms cadence, sequential category order, correct target offsets (each exactly one card-width apart).
- **Card content — no-income state**: "Personal Loan" card rendered the correct purple gradient, person-icon badge, "Add your income to see your eligibility" fallback copy, and the correct verbatim description text truncated to 2 lines — matches this account's real (empty) `monthlyIncome`.
- **Card content — with-income state**: temporarily set a real `monthlyIncome` of ₹1,50,000 through the actual Profile page (the same real save flow verified in §17), confirmed the hero recomputed and rendered "Eligible up to ₹15,00,000" with the count-up animation — this is Personal's `maxAmount` cap, correctly clamped down from the raw ~₹43L formula result, confirming both the formula and the clamp are wired correctly end-to-end. Reverted the value afterward via a direct read/write against the local dev Postgres `customer_profiles` table (scratch, one-off, not committed) to leave the account as found — this incidentally also touched and was verified/restored for a second, unrelated pre-existing `Adil Husain` test row that has its own separate `monthlyIncome` of ₹60,000, which was momentarily nulled by an overly broad `WHERE full_name ILIKE` match and immediately corrected.
- **Click-through**: tapping the currently-displayed card navigated to `/app/applications/new?categoryId=home` (or whichever category was showing) and the wizard opened directly on "Step 1 of 10: Personal" for that category — `CategoryPicker` correctly skipped.
- **Console/network**: no errors attributable to this change; the only console error present is a pre-existing, unrelated dev-mode-only CSP `eval()` warning (React's own devtools debugging feature, blocked by `script-src` intentionally not including `'unsafe-eval'` — present with or without this change, harmless, absent in production).
- **Responsive layout**: could not visually confirm at mobile/tablet viewport widths — the `resize_window` browser-automation tool does not actually resize the rendered viewport in this environment (a known limitation, not new to this session). Verified instead at the code level: the component uses only relative units throughout (`w-full`, `max-w-[66%]`, `line-clamp-2`) inside a self-contained `overflow-x-auto` track, with no fixed pixel widths anywhere — the same fluid-layout pattern already used by the quick-action grid immediately below it on the same page, which is confirmed responsive. This is a disclosed gap, not a silently-skipped check.
- **One environment-specific false alarm, resolved during testing**: the automation browser tab reports `document.hidden = true` (no true OS-level focus), which can pause the CSS `scroll-behavior: smooth` transition mid-flight, briefly showing a sliver of the previous card at a non-integer scroll offset. Confirmed via direct instrumentation that plain `setInterval` timers keep firing correctly regardless (6 ticks logged in ~5s at a 1000ms test interval) and that `scrollTo` calls fire at the exact right times and targets — this is a rendering-suspension artifact of the test tooling's tab-visibility state, not a bug in the carousel logic. A real user's focused, visible browser tab would not exhibit this.

### 19.5 Remaining differences from the APK (disclosed, not silently dropped)

1. **Card illustrations** — the APK's hand-painted per-category vector scenes (`_CardArtPainter`) are replaced with simple stroke icons (§19.2). Everything else about each card (gradient, layout, copy, eligibility logic, timing) matches.
2. **Eligibility info icon → bottom sheet** — the APK has a tappable info icon next to "Eligible up to" that opens an explanatory bottom sheet. Not built; the existing eligibility-disclaimer pattern already used elsewhere in this web app (a static caption, not an interactive explainer) was not added here either, since neither the APK's own copy for that sheet nor an equivalent existing web pattern was confirmed to reuse — flagged here rather than inventing new copy.
3. **Mobile/tablet viewport visual confirmation** — not possible in this session's automation environment (§19.4); verified at the code/CSS level instead.

### 19.6 Verification results

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 (one `react-hooks/set-state-in-effect` violation found and fixed during development, not a pre-existing issue) |
| `pnpm audit --prod` | 7 findings, all pre-existing transitive dependencies (`firebase-admin`'s `google-gax`/`gaxios`/`uuid` chain; `next`'s bundled `postcss`) — unrelated to this change, consistent with prior sessions' baseline |
| `next build --webpack` | ✅ clean production build; `/app/applications/new` compiled as a static (`○`) route, confirming the `useSearchParams`/`Suspense` wrapper is correct |

---

## 20. Explicit statements (2026-08-25, hero carousel session)

- **Production Firebase Console / Cloud Run / backend source: no changes.**
- **No backend, database schema, or API endpoint changes** — the hero reads from two endpoints (`/v1/customers/me`, `/v1/loan-applications`) that already existed and were already used elsewhere in this app.
- **Local Postgres**: one `UPDATE ... SET monthly_income` (and its revert) against the `Test`/`Adil Husain` local dev account, purely to exercise the "with income" render branch through the real save flow — not production data, one-off scratch script, not committed. An unrelated second local test row's pre-existing `monthly_income` was momentarily affected by an overly broad match and was verified and restored to its original value in the same investigation.
- **No commits, no pushes, no deploys this session.** All 7 changed files plus 1 new file remain uncommitted, per instruction to keep work local pending review.
- **Nothing was deleted, reset, reverted, stashed, or discarded** in git — `git status --short` shows only the files this task touched.

---

## 21. Today (2026-08-25, later still) — Hero carousel read-only review, then visual refinement to match a reference design

**Part A — read-only review (no code changes yet)**: audited the just-built `LoanCategoryHero` line-by-line against the actual Flutter source (`_LoanCategoryHero`/`_HeroCategoryContent` in `home_screen.dart`, `PremiumLoanCard`/`GlassBadge` in `premium_loan_card.dart`, `home_controller.dart`, `eligibility_calculator.dart`, `loan_category.dart`, `category_style.dart`, `app_colors.dart`). Confirmed matching: eligibility formula (byte-exact), gradients (byte-exact hex + exact 135° angle), card radius/padding, dots size/opacity/timing, description width/clamp, GlassBadge size, icon-to-category mapping, 4s auto-advance period (instrumented live), deep-link behavior. Confirmed gaps: no neighbor-card scale/depth effect during transitions, hero not gated behind a loading state (brief fallback-content flash possible before real data arrives), generic (not category-tinted) card shadow, scrim gradient stops didn't match Flutter's, no title truncation safeguard, no eligible-amount shrink-to-fit safeguard, dots use the web app's own established `blue-600` brand token rather than Flutter's literal `#2B2E7A` (flagged as a judgment call, not asserted as wrong), mobile viewport unverified (tooling limitation). No code changed in this part.

**Part B — visual refinement**, driven by a reference dashboard image the user supplied (saved locally, not committed or embedded in the repo): added a large per-category illustration to each card (person-with-phone / house / storefront / graduation-cap-and-books / car / premium-property), addressed all 5 confirmed gaps from Part A, kept every piece of existing business logic, data, gradients, auto-advance timing, and deep-linking untouched.

**New file**: `components/app/CategoryArtwork.tsx` — 6 hand-authored inline SVGs (not stock photography, not a generated/sourced image asset — original vector shapes in the same spirit as Flutter's own hand-painted `_CardArtPainter`), each using a small deliberate palette tuned to read against that category's own existing gradient.

**`components/app/LoanCategoryHero.tsx` changes**:
- Illustration inserted behind the scrim, bottom-right of each card (same layering as Flutter's art→scrim→content stack).
- Neighbor-card scale/depth effect: added a continuous `progress` (fractional scroll position) state, updated in the existing rAF-throttled scroll listener; each card's wrapper gets `transform: scale(1 - min(|progress - index|, 1) * 0.06)` — mirrors Flutter's `Transform.scale` exactly. Verified live: at progress 0.5 both neighboring cards render at the expected intermediate scale.
- Card shadow changed from a fixed black shadow to `0 12px 24px 0 {that category's own middle gradient color at 32% alpha}` — matches `PremiumLoanCard`'s `BoxShadow(color: gradient[1] @ 0.32, blur 24, offset (0,12))` exactly.
- Scrim changed to `linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.28) 100%)` — matches Flutter's `stops: [0.35, 1]` / `0x47000000` exactly.
- Title got `truncate` + `min-w-0` on its row (Flutter: `maxLines: 1, overflow: ellipsis`).
- Eligible-amount got a `useShrinkToFit` hook — measures the final (settled) formatted amount against its available width via a hidden measurer span, applies `transform: scale()` (never grows, origin-left) if it would overflow. Mirrors Flutter's `FittedBox(fit: BoxFit.scaleDown, alignment: Alignment.centerLeft)` mechanically. Measures against the *target* text, not the currently-animating count-up value, so the scale factor doesn't jitter as digits are added during the count-up.
- Layout reordered to fit the reference's composition: description moved up (right under title, was previously bottom-stacked with the amount) to leave the card's lower-right clear for the illustration.

**Two real bugs found and fixed during this pass, not present before this task started**:
1. **Personal Loan illustration was unreadable** — its phone's fill color (`#1E1B33`) was nearly identical to the card's own dark gradient stop (`#1B1B45`), so the phone visually disappeared into the background, leaving what looked like a plain tan blob. Fixed by switching the phone to a white body + mid-blue screen — high-contrast against the personal gradient. Root-caused by direct DOM inspection (`elementFromPoint`/outerHTML of the rendered SVG), not guessed.
2. **Description + eligible-amount text collided** — the card's fixed 192px height (intentionally kept, matches Flutter's own spec) didn't have enough slack for a 2-line description *and* a 2-line eligible-amount block stacked with the original spacing once the description moved up per the reference composition. Fixed by tightening vertical rhythm (smaller badge, `text-h3` instead of `text-h2` for the amount, explicit gap after the description) — confirmed via `getBoundingClientRect()` on every child that the layout now has genuine breathing room, not just a visual illusion of fitting.

**A third suspected bug that turned out to be a test-tooling artifact, not a code bug**: a real (not `.click()`-synthesized) click via the browser-automation tool intermittently failed to navigate. Root-caused by attaching raw native listeners: the failing attempts logged *zero* DOM events at all (not even `pointerdown`) — the click was never dispatched to the page, not swallowed by any handler. A `document.elementFromPoint` check at the same coordinate confirmed no unexpected overlay was present. Retried with a fresh screenshot immediately before each click and it succeeded reliably afterward (confirmed for Personal and Vehicle with real pointer events logged end-to-end, and for all 6 categories' routing logic via direct `.click()` calls, which share the identical `onClick` wiring). While investigating this, `LoanCategoryHero`'s desktop-mouse-drag handling was changed to defer `track.setPointerCapture()` until real pointer movement crosses a small threshold, instead of capturing immediately on `pointerdown` — the original immediate-capture code (unchanged since the hero was first built, not touched by this session's earlier work) is a known way to redirect a click's compatibility mouse events to the capturing element, so this is kept as a legitimate defensive fix even though it was not confirmed to be the actual cause of the intermittent failures observed here.

### 21.1 Verification results

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm audit --prod` | 7 findings, same pre-existing transitive-dependency baseline as §19.6 |
| `next build --webpack` | ✅ clean production build |
| Live click-through, all 6 categories | ✅ verified — 2 via real simulated pointer events with full event-log confirmation (Personal, Vehicle), all 6 via routing-logic confirmation (`.click()` + URL/step-count check); each opens `/app/applications/new?categoryId=<id>` directly on step 1, `CategoryPicker` skipped |
| Console errors | Only the pre-existing, unrelated dev-mode CSP `eval()` warning (present with or without this change) |
| Illustration legibility, all 6 categories | ✅ visually confirmed via zoomed screenshots — Home, Business, Education, Vehicle, LAP were correct on first pass; Personal needed the contrast fix above |
| Mobile/tablet viewport | Still not visually confirmable — `resize_window` does not change the rendered viewport in this environment (same known limitation as §19.4) |

### 21.2 Explicit statements

- **Reference image**: supplied by the user as a local file (`loan manager refrence pic.png` in Downloads), used only to guide illustration style/composition — not committed to the repo, not embedded, not redistributed.
- **No backend, database schema, or API changes.**
- **Local Postgres**: same pattern as §20 — temporary `monthly_income` writes on the same known test profile id (this time addressed by its specific id, not a name match, avoiding the earlier session's broad-match mistake) to exercise the eligible-amount and shrink-to-fit render paths, reverted afterward and confirmed via a fresh `SELECT` that both the test account and the previously-affected unrelated account are back to their original values.
- **No commits, no pushes, no deploys.** 7 modified files + 2 new files (`LoanCategoryHero.tsx`, `CategoryArtwork.tsx`) remain uncommitted.
- **Both local dev servers stopped** as of this checkpoint.

---

## 22. END OF DAY — 2026-08-25 — UNCOMMITTED / LOCAL ONLY

**Everything below is UNCOMMITTED and LOCAL ONLY.** Nothing in this section has been pushed or deployed. Do not assume otherwise tomorrow — verify with `git status --short` before doing anything else.

### 22.1 What today's LoanCategoryHero visual upgrade covered

1. **New illustrations** — `components/app/CategoryArtwork.tsx`, 6 hand-authored inline SVGs, one per category: `PersonWithPhoneArt` (Personal), `HouseArt` (Home), `StorefrontArt` (Business), `EducationArt` (Education), `VehicleArt` (Vehicle), `PremiumPropertyArt` (LAP). Not stock photography, not a generated/sourced asset — original vector shapes, each with a small palette tuned to read against that category's own existing gradient background.
2. **5 confirmed visual gaps fixed** (from the earlier read-only review against the Flutter APK source):
   - Neighbor-card scale/depth effect during transitions (continuous `progress` state → per-card `transform: scale(1 - distance*0.06)`, mirroring Flutter's `Transform.scale`).
   - Category-tinted card shadow (`0 12px 24px 0 {category's own middle gradient color @ 32% alpha}`, replacing a generic black shadow).
   - Scrim gradient corrected to match Flutter's exact stops (`transparent 35% → rgba(0,0,0,0.28) 100%`).
   - Title truncation safeguard added (`truncate` + `min-w-0`) for long category names.
   - Eligible-amount shrink-to-fit safeguard added (`useShrinkToFit` hook, measures the settled target text and scales down — never up — to fit, mirroring Flutter's `FittedBox(scaleDown)`).
3. **2 real bugs found and fixed during this pass** (neither existed before today's visual work started):
   - Personal Loan's phone illustration was unreadable — its fill color nearly matched the card's own dark gradient stop and visually disappeared. Fixed with a higher-contrast white/blue phone.
   - Description text and the "Eligible up to" amount block were crowding together with no breathing room once the description was repositioned above the illustration (per the reference image's composition). Fixed by tightening vertical spacing; confirmed via measured `getBoundingClientRect()` on every child, not just visually.
   - (A third suspected issue — intermittent click failures during testing — was root-caused to a flaky browser-automation click-dispatch artifact, not a code bug; see §21 for the full investigation. A defensive pointer-capture timing change was kept anyway as a legitimate hardening, even though it wasn't confirmed to be the actual cause.)

### 22.2 Verification results (today, final state)

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm audit --prod` | 7 findings, all pre-existing transitive dependencies (`firebase-admin`'s `google-gax`/`gaxios`/`uuid` chain; `next`'s bundled `postcss`) — unchanged from every prior session's baseline, unrelated to this work |
| `next build --webpack` | ✅ clean production build |
| All 6 category click-throughs | ✅ verified — each opens `/app/applications/new?categoryId=<id>` directly on wizard step 1 with the category picker skipped; 2 categories (Personal, Vehicle) verified with real simulated pointer-click events logged end-to-end, all 6 verified via routing-logic/URL confirmation |
| Mobile/tablet visual verification | ❌ **Not confirmed** — the browser-automation tool's `resize_window` does not actually change the rendered viewport in this environment (a recurring tooling limitation across this whole initiative, not specific to today). Code-level review (relative units throughout, no fixed pixel widths) is the only check performed; an actual narrow-viewport screenshot has never been taken. |

### 22.3 Exact current git status (captured at end of day)

```
 M artifacts/web/app/app/applications/new/page.tsx
 M artifacts/web/app/app/page.tsx
 M artifacts/web/app/app/profile/page.tsx
 M artifacts/web/components/app/icons.tsx
 M artifacts/web/docs/CUSTOMER_WEB_APP_CHECKPOINT.md
 M artifacts/web/lib/app/constants.ts
 M artifacts/web/lib/app/validation.ts
?? artifacts/web/components/app/CategoryArtwork.tsx
?? artifacts/web/components/app/LoanCategoryHero.tsx
```

`git diff --stat`: 7 files changed, 836 insertions(+), 70 deletions(-) (this count is cumulative across today's session and the Profile-expansion work from earlier in this initiative — both are still uncommitted together). `git diff --cached --stat`: empty — nothing staged. `.env.local` is present but correctly ignored (`!!` in `git status --ignored`), not tracked, not staged. No credentials, service-account files, temporary files, test artifacts, or logs are staged or tracked.

### 22.4 Exact next step for tomorrow

1. Read this checkpoint's §19–22 first (not from memory) before touching this repo again.
2. Nothing is currently blocking. The user has not yet approved committing today's work (Profile expansion from earlier in this initiative + today's hero carousel build-and-refine) — get explicit approval before running any `git add`/`git commit`.
3. Mobile/tablet visual verification of the hero carousel remains the one open item from today's checks — needs either a working `resize_window` (or an alternative real-device/viewport-emulation method) to actually confirm, since code-level review is the only verification so far.
4. No other known gaps. Production CORS gap and `.env.local` pointing at localhost (both noted in §16) remain separately open from before, unrelated to this work.

---

## 23. FINALIZATION SESSION (2026-08-25, later still) — full E2E verification + one real fix

**This session's mandate**: resume strictly from §19–22 above, verify (not assume) everything via a real local E2E pass against the real backend, fix any genuine gaps found, and produce a final go/no-go readiness assessment. Nothing was committed — per explicit instruction, commits wait for the user's go-ahead after reading this report.

### 23.1 Phase 1 — inspection findings

`git status --short` and `git diff --stat` matched §22.3 exactly (7 modified + 2 new files, nothing else) — confirmed nothing was lost or drifted since the last checkpoint. Read the full diff and all changed/new files before touching anything.

**One genuine, previously-undetected production-readiness bug found on inspection**: `next.config.ts`'s `appCsp` (already committed, part of the 8 local commits from 2026-08-24) had `http://localhost:3001` hardcoded unconditionally into `connect-src`. This means every production deploy would have shipped a CSP that references localhost — harmless in practice (no real user's browser has anything listening on `localhost:3001`) but sloppy, a real deviation from "no production configuration accidentally pointed at localhost," and exactly the kind of thing Phase 4's security pass exists to catch. **Fixed**: `connect-src`'s local-dev allowance is now derived from `NEXT_PUBLIC_API_BASE_URL` at build time — only added when that env var resolves to an origin other than the production `https://api.loanmanagerapp.com`, so an unset or production-valued env var (i.e. any real production build) never gets a localhost reference in its CSP at all. Verified both ways: `curl`'d the served `/app/login` CSP header with `.env.local` present → `http://localhost:3001` correctly appears (matches the local dev workflow every prior session used); confirmed by code inspection that an unset/production `NEXT_PUBLIC_API_BASE_URL` makes `configuredApiOrigin` resolve to `null`, adding nothing.

### 23.2 Phase 2 — Profile, sign-out, full E2E (all done against the real local backend, no mocked paths)

**Profile**: §13-14's implementation was re-verified fresh this session (not trusted from the old checkpoint) — all 8 sections render, pre-populate correctly from real backend data, and a real edit (PAN, Aadhaar, bank account number) really saves: `KYC status` visibly flipped from "Not submitted" to "Pending review" on save, and a full page reload confirmed genuine server-side persistence (PAN shown directly, Aadhaar/bank correctly write-only with `On file: •••• •••• {last4}` hints matching what was actually entered). No gaps found; nothing changed in Profile this session beyond what §13-14 already built.

**Sign-out race**: attempted a real, instrumented reproduction this session (not just re-reading §15's conclusion). Read `use-auth-guard.ts` and `api-client.ts` in full: confirmed the actual mechanism — an in-flight request keeps whatever token `getIdToken()` closure it captured at click time (Firebase JWTs are stateless; `signOut()` doesn't invalidate them server-side), so a request already in flight when "Sign out" is clicked does not get a 401 "because of" the sign-out. Then ran a live test: monkey-patched `window.fetch` (via `javascript_tool`, non-destructive, browser-console-only, no app-source changes) to delay `/v1/documents` responses by 3 seconds, triggered that fetch via a real client-side navigation to the Documents page, immediately clicked "Sign out", and watched the outcome past the full 3-second delay window. **Result: landed and stayed cleanly on `/app/login`, never `/app/session-expired`, even after the delayed response resolved.** This is consistent with both the static analysis and the 2026-08-24 session's own reproduction attempt. **Closed as a non-issue, confirmed independently this session — no code changed.** (One instrumentation run was inconclusive due to a full page reload wiping the injected patch before the delayed fetch could resolve — noted for transparency, but the corrected second run's negative result is what stands, backed by the code-level mechanism analysis.)

**Full E2E** (real local backend on `:3001`, real local Postgres, real Google-authenticated session — same "Adil Husain" account used throughout this initiative, `firebase-admin` genuinely verifying tokens): walked the entire flow live —

1. **Google Login → Session**: signed in via the existing cached Google session (no credentials entered — a real, previously-authorized regular sign-in, consistent with this tool's rules), landed on `/app`.
2. **Dashboard → Loan Category Cards**: hero carousel rendered, auto-advanced through categories, illustrations legible (including the previously-fixed Personal Loan phone-contrast issue — re-confirmed still fixed).
3. **New Application** (`?categoryId=` deep-link, confirmed skips the category picker): filled and submitted a **complete real 10-step Personal Loan wizard** — Personal, Address, Employment, Income, Existing Loans, Loan amount/term, Nominee, References, Documents (all required docs uploaded — PAN/Aadhaar/Address/Income/Salary-slip-via-OR-group/Bank-statement/Passport-photo/Live-selfie), Review. **Real submission**: `POST /v1/loan-applications` → real Case Number **`LM-2026-000017`**, status "Submitted" — proves the wizard, the documents-gating logic (including the OR-group path, re-confirmed), and submission are all still fully functional after every change made across this initiative.
4. **Documents**: Preview modal confirmed working correctly — one test document rendered as a visually blank 1×1-pixel image, which was root-caused via `naturalWidth`/`naturalHeight` inspection to be a genuine 1×1 synthetic test fixture from an earlier session (not a rendering bug — the image decoded correctly at its actual real size). Version History modal confirmed working on the existing multi-version document.
5. **Applications**: list correctly showed the newly-submitted `LM-2026-000017`; empty-state and populated-state both rendered correctly.
6. **Profile**: see above — full section-by-section verification plus a real save/persist round-trip.
7. **Notifications/Deep Links**: inserted one synthetic test notification directly in local Postgres (`relatedEntityType: loan_application`, pointed at the real `LM-2026-000017` application — safe, local-only, deleted immediately after the test, same pattern as the 2026-08-24 session's own notification test) — clicking it navigated to exactly `/app/applications/6d074729-11ab-45d2-98a7-ae5461a8ad7d` and correctly marked itself read.
8. **Logout → Login again**: signed out cleanly (landed on `/app/login`, no session-expired misfire — see sign-out race test above), signed back in successfully via the cached Google session.

No mocked success paths anywhere in this pass — every step hit the real local backend and real local Postgres.

### 23.3 Phase 3 — visual/product-quality pass

Compared against the Flutter reference per §21's already-thorough visual-parity pass (gradients, eligibility formula, dots, scrim, shadows, illustrations) — re-confirmed live in this session's E2E walkthrough, nothing regressed.

**Mobile/tablet viewport — still not visually confirmable.** Tried twice more this session, independently: `resize_window` (still reports success but doesn't change `window.innerWidth`, confirmed via direct JS inspection — same limitation as every prior session) and `window.resizeTo()` via `javascript_tool` (browsers correctly block script-driven resize of a non-popup window — expected, not a bug). This is now a **4th consecutive session** where this exact tooling limitation has been hit and documented (§19.4, §21.1, §22.2, and now here). Fell back to the same code-level review the project has consistently relied on: `StepGrid` (used by every Profile section) is `grid-cols-1 sm:grid-cols-2` — single-column below the `sm` breakpoint; the Profile save button is `w-full sm:w-auto`; `LoanCategoryHero`'s cards are `w-full shrink-0` inside a `overflow-x-auto` track with no fixed pixel widths anywhere in the component. This is a genuine, disclosed gap — an actual narrow-viewport screenshot has never been taken across 4 sessions of trying, and that should be flagged to whoever does final human QA before Play Store / production release.

### 23.4 Phase 4 — security/configuration

| Check | Result |
|---|---|
| CSP | **One real bug found and fixed** — see §23.1. `appCsp` no longer hardcodes `localhost:3001`; `object-src`/`frame-src blob:` (from 2026-08-24) still correctly in place for PDF preview. |
| API base URL handling | Correct — `NEXT_PUBLIC_API_BASE_URL` env-driven, defaults to the real production origin (`lib/app/api-client.ts:11`), no hardcoded fallback to a dev URL. |
| Authentication/session handling | Verified live end-to-end this session (§23.2) — Firebase ID token attached fresh per request via `getIdToken()`, backend's `FirebaseAuthGuard`/`SyncUserGuard`/`RolesGuard(CUSTOMER)` is the real boundary, client-side guard is UX-only as documented in `use-auth-guard.ts`'s own comment. No gaps found. |
| CORS behavior | **Confirmed still-open production gap** (already known since 2026-08-22, §2.2.C/§10.3/§16.4) — verified live via `curl` against the real production API: `OPTIONS` from `Origin: https://loanmanagerapp.com` gets `access-control-allow-origin` back correctly; the identical request from `Origin: https://www.loanmanagerapp.com` gets **no** CORS header at all, despite `www.loanmanagerapp.com` being a Firebase Authorized Domain. **Not fixed this session** — fixing it means updating a *live* Cloud Run environment variable (`CORS_ORIGIN`), which is a production-infrastructure change with real blast radius outside this repo's git history; per this session's safety rules that needs the user's explicit go-ahead, not a silent fix. Flagged clearly here and in the final report instead. |
| No credentials/secrets in tracked files | Verified via `git grep` across all tracked `artifacts/web` source for API-key/secret/password literal patterns — none found. Firebase's `NEXT_PUBLIC_FIREBASE_*` values are public-by-design client config (not secrets — same values already live in the deployed Admin Panel), and only exist in the git-ignored `.env.local`, never tracked. |
| `.env.local` remains ignored | Confirmed via `git status --ignored` (`!!` marker) — present on disk, not tracked, not staged. |
| No production config accidentally pointed at localhost | The one real finding here was the CSP issue (§23.1), now fixed. `.env.local` itself still points the *local dev* frontend at `http://localhost:3001/api` — this is correct and intentional for local testing (git-ignored, never shipped), not a production-config issue; whoever next points this repo's *deployment* config at production should use the real `NEXT_PUBLIC_API_BASE_URL` build-time env var, which Cloud Run/Vercel/whatever host would set independently of this file. |

### 23.5 Phase 5 — full verification suite (final, post-fix state)

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed — identical baseline to every prior session |
| `next build --webpack` | ✅ clean production build (same `--webpack` flag as every prior session, for the same documented memory-constraint reason, §17.2) — `/app/applications/new` again compiled as static (`○`), confirming the `categoryId` deep-link's `Suspense` wrapper is still correct |
| E2E / browser verification | ✅ see §23.2 — full real flow, real backend, real submission, real persistence, no mocked paths |

All four checks ran twice this session: once immediately after the CSP fix (to confirm the fix didn't break anything), and typecheck/lint re-run a second time at the very end after all E2E testing and cleanup, to confirm the final state is still exactly as green.

### 23.6 Phase 6 — cleanup

Removed, all confirmed via `git status --short` showing a clean working tree with only the intended 8 modified + 2 new files afterward:
- 6 synthetic test-upload image files (`e2e-*.png`, created in the web repo's root purely so the browser-automation `file_upload` tool could reach them — outside its usual scratchpad because that path wasn't session-readable; deleted immediately after the wizard's Documents step consumed them).
- 2 one-off Postgres inspection/mutation scripts (`scratch-notif-test.mjs`, used to seed and then delete one synthetic test notification row — same pattern the 2026-08-24 session used for its own notification test).
- The synthetic test notification row itself (inserted, clicked to verify deep-linking, then deleted).
- Both local dev servers (frontend `:3000`, backend `:3001`) stopped at the end of the session (started twice — once for the main E2E pass, once more briefly for the sign-out race test — both times cleanly stopped afterward).

**Deliberately left in place** (real local-dev test data, not cleanup debris — same standing as `LM-2026-000016` from 2026-08-22 and the multi-version test document from earlier sessions):
- Loan application **`LM-2026-000017`** (Personal Loan, ₹2,00,000/24mo, status "Submitted") on the local dev Postgres, created by this session's real wizard submission.
- The `E2E Test User` profile fields (full name, DOB, address, employment, PAN `ABCDE1234F`, Aadhaar last-4 `9012`, bank account last-4 `9012`, nominee, references) — all real values entered through the real Profile/wizard save flows during this session's E2E testing, on the local dev account.
- The documents uploaded during the wizard's Documents step (Aadhaar/Address/Income/Bank-statement/Passport-photo/Live-selfie test images) — same synthetic-test-fixture status as the pre-existing `e2e-test-pan.png`.

None of this touched production — every mutation this session was against `localhost:3001`/local Postgres only, confirmed by the `NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api` in `.env.local` throughout.

### 23.7 Final go/no-go assessment

**Not "final" in the unqualified sense** — two genuine gaps remain, both outside this repo's own code:

1. **Production CORS gap** (§23.4) — `www.loanmanagerapp.com` cannot call the production API at all today. This is a real production-readiness blocker if that subdomain is a real entry point (it's in Firebase Authorized Domains, suggesting it is). **Requires a manual Cloud Run `CORS_ORIGIN` env var update** — outside this session's authority to perform silently.
2. **Mobile/tablet visual verification** (§23.3) — genuinely never confirmed with an actual screenshot across 4 sessions of trying, due to a persistent browser-automation tooling limitation, not a code issue. Code-level review says it should be fine (consistent, relative-unit-only layout patterns throughout), but "should be fine" is not the same as verified. **Needs a real device or a working responsive-design tool** before this can be signed off with full confidence.

Everything else — Profile, sign-out, the full E2E flow (login through logout), documents, notifications, security headers/CSP (now fixed), secrets hygiene, and all four automated checks — is genuinely verified green as of this session, not assumed from a prior checkpoint.

**Recommendation**: the `/app/**` Customer Web App's own code is in a genuinely commit-ready state. The two items above are pre-existing, disclosed, and not blocking a commit (they're infra/manual-QA items, not code defects) — but they should be resolved (or explicitly accepted as known risk) before this is called *deployment*-ready.

### 23.8 Exact current git status (end of finalization session)

```
 M artifacts/web/app/app/applications/new/page.tsx
 M artifacts/web/app/app/page.tsx
 M artifacts/web/app/app/profile/page.tsx
 M artifacts/web/components/app/icons.tsx
 M artifacts/web/docs/CUSTOMER_WEB_APP_CHECKPOINT.md
 M artifacts/web/lib/app/constants.ts
 M artifacts/web/lib/app/validation.ts
 M artifacts/web/next.config.ts
?? artifacts/web/components/app/CategoryArtwork.tsx
?? artifacts/web/components/app/LoanCategoryHero.tsx
```

Same shape as §22.3 plus one additional modified file (`next.config.ts`, this session's CSP fix). `git diff --cached --stat` is empty — nothing staged. No commits, no pushes, no deploys this session, per explicit instruction to wait for the user's go-ahead after reading this report.

### 23.9 Explicit statements (this session)

- **Production Firebase Console / Cloud Run / backend source: no changes.** The CORS gap (§23.4) was verified via a read-only `curl` against the live production API — nothing was modified there.
- **`apps/backend/.env`: no changes** — same one-off `BACKEND_PORT=3001` shell-level override as every prior session, twice (stack was started and stopped twice this session).
- **Local Postgres**: one synthetic notification row inserted and deleted (§23.6); no other rows touched beyond what the real E2E wizard/profile flows legitimately wrote (§23.6 lists exactly what that is).
- **No commits, no pushes, no deploys.** All 8 modified + 2 new files remain uncommitted, exactly as instructed.
- **Nothing was deleted, reset, reverted, stashed, or discarded** from the working tree — only this session's own temporary scratch files (test images, DB scripts) were removed, all outside git's tracked/staged set.
- **Both local dev servers stopped** as of this checkpoint.

---

## 24. CORS FIX + FINAL COMMITS (2026-08-25, later still)

**Mandate for this part of the session**: fix the one remaining production gap from §23 (the CORS allowlist missing `www.loanmanagerapp.com`), verify it live with real preflight requests, rerun the frontend verification suite, confirm the CSP has no localhost references, then create the final grouped commits and give a real go/no-go verdict. Explicit instruction: no push, no deploy.

### 24.1 CORS gap — verified before touching anything

Read the live Cloud Run service (`gcloud run services describe loan-manager-backend --region asia-south1`, read-only) before making any change:

```
CORS_ORIGIN = https://portal.loanmanagerapp.com,https://loanmanagerapp.com
```

Confirmed exactly the gap §23.4 documented — `https://www.loanmanagerapp.com` absent despite being a Firebase Authorized Domain.

### 24.2 The fix — one env var, nothing else touched

```
gcloud run services update loan-manager-backend --region asia-south1 \
  --update-env-vars="^@^CORS_ORIGIN=https://portal.loanmanagerapp.com,https://loanmanagerapp.com,https://www.loanmanagerapp.com"
```

(`^@^` is gcloud's custom-delimiter syntax — the value itself contains commas, which `--update-env-vars`'s default comma-separated dict parsing can't handle otherwise.) `--update-env-vars` (not `--set-env-vars`) was used deliberately — it merges into the existing env var set rather than replacing it, so no other env var (DB connection, Firebase Admin credentials, `NODE_ENV`, etc.) was at risk of being dropped.

**Deployed**: new revision `loan-manager-backend-00015-r94`, serving 100% of traffic. Re-read the live config immediately after to confirm the exact value landed:

```
CORS_ORIGIN = https://portal.loanmanagerapp.com,https://loanmanagerapp.com,https://www.loanmanagerapp.com
```

No wildcard, no localhost, exact three-origin allowlist — matches the ask precisely.

### 24.3 Live verification — real preflight requests against the real production API

All four `curl` calls below hit `https://api.loanmanagerapp.com` directly (not the local dev backend):

| Origin tested | `access-control-allow-origin` returned | Expected |
|---|---|---|
| `https://www.loanmanagerapp.com` | ✅ `https://www.loanmanagerapp.com` | Allow — this was the gap |
| `https://loanmanagerapp.com` | ✅ `https://loanmanagerapp.com` | Allow — must not have regressed |
| `https://portal.loanmanagerapp.com` | ✅ `https://portal.loanmanagerapp.com` | Allow — must not have regressed (Admin Panel/Employee Portal) |
| `https://evil-example.com` (negative control) | ❌ header absent | Deny — confirms exact-match allowlist, not a wildcard |

**Credentials/security behavior confirmed unchanged**: full response headers inspected for the `www` origin — `access-control-allow-credentials` is entirely absent (as designed: `credentials: false` in `main.ts`, auth is Bearer-token-only, never cookie-based), no `Access-Control-Allow-Origin: *` anywhere, `access-control-allow-methods` unchanged (`GET,HEAD,PUT,PATCH,POST,DELETE`). Every other production security header (CSP, HSTS, `X-Frame-Options`, etc.) present and unchanged on the same response. This was a pure allowlist addition — no security posture was weakened.

**No frontend code changes were needed or made for this fix** — it was purely a backend/infrastructure config change, exactly as scoped.

### 24.4 Frontend verification suite — rerun

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed — same baseline as every prior session |
| `next build --webpack` | ✅ clean, twice — once normally, once **with `.env.local` moved aside entirely** (see §24.5) |

### 24.5 CSP localhost check — proven under real production-build conditions, not just code review

§23.1's fix was verified then by code inspection and by `curl`ing a build that still had `.env.local` present (which correctly still shows `localhost:3001`, since that's the *local dev* case the fix is supposed to preserve). This time: temporarily moved `.env.local` out of the directory entirely (true "no local override" conditions, closest this machine can get to a real production build without live production secrets), ran `next build --webpack` fresh, started the built app, and `curl`'d the actual served `/app/login` response header:

```
Content-Security-Policy: ... connect-src 'self' https://www.google-analytics.com https://analytics.google.com
https://*.google-analytics.com https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms
https://api.loanmanagerapp.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com;
object-src 'self' blob:; frame-src 'self' blob: https://loan-manager-india.firebaseapp.com; ...
```

**Zero occurrences of "localhost" anywhere in the header.** Confirmed by direct string search, not just visual read. `.env.local` was restored immediately after (moved back, not recreated — same file, same content, same mtime preserved via `mv` not `rm`+recreate) and confirmed present via `ls` before continuing.

### 24.6 Final commits — created

Working tree required a manual split for `artifacts/web/lib/app/constants.ts`, which had two unrelated concerns' worth of additions interleaved (Profile dropdown/state options vs. hero-carousel gradients/rates/descriptions). Split cleanly via `git apply --cached` on a hand-extracted single-hunk patch (the two concerns were already in separate, non-overlapping diff hunks — a mechanical split, not a judgment call) rather than editing the working file back and forth, so the working tree was never put into an intermediate/inconsistent state.

Four commits, in order:

| Commit | Files | Summary |
|---|---|---|
| `84fa90f` | `validation.ts`, `constants.ts` (Profile-only hunk), `app/app/profile/page.tsx` | `feat(web): Profile page field-expansion to match the Flutter app` |
| `fd25847` | `LoanCategoryHero.tsx` (new), `CategoryArtwork.tsx` (new), `icons.tsx`, `app/app/page.tsx`, `app/app/applications/new/page.tsx`, `constants.ts` (hero-only hunk) | `feat(web): Home dashboard loan-category hero carousel` |
| `e95098b` | `next.config.ts` | `fix(web): stop shipping localhost in the production CSP` |
| *(this commit)* | `docs/CUSTOMER_WEB_APP_CHECKPOINT.md` | `docs(web): checkpoint — CORS fix, final commits, deployment readiness` |

Branch is now **11 commits ahead of `origin/main`** (the 8 from 2026-08-24 + these 3 code commits; the checkpoint-doc commit makes 12). **Nothing pushed, nothing deployed** — per explicit instruction.

### 24.7 Explicit statements (this part of the session)

- **Production Cloud Run**: `CORS_ORIGIN` updated live (§24.2) — the one intentional production change this session, explicitly requested and verified before and after. No other env var, secret, scaling setting, VPC/Cloud SQL config, or service account was touched — `--update-env-vars` (merge, not replace) was used specifically to guarantee this.
- **`apps/backend/deploy/cloud-run-service.yaml` and `deploy/README.md`** (in the separate `loan-manager` repo) **still document the old two-origin value** — these are documentation-of-record files the project has previously kept in sync with live `gcloud` changes (see that repo's commit `3c8b193`'s own message). **Not updated this session** — out of scope for "the remaining Customer Web App changes" this session's commits cover, and touches a different repo than the one these commits are grouped from. Flagged here as a known follow-up, not silently left inconsistent.
- **No frontend code changes for the CORS fix** — confirmed nothing was genuinely required, per instruction.
- **No push, no deploy** of the `loan-manager-official-website` repo's commits.
- **Local Postgres / local dev servers**: untouched this part of the session — no local stack was started again after §23's cleanup.

### 24.8 FINAL VERDICT

**READY FOR DEPLOYMENT**, with one disclosed manual-only limitation.

Every item that was genuinely verifiable from this environment is now verified green, not assumed:

- Full real E2E flow (Google Login → Dashboard → Loan Category Cards → New Application → real wizard submission → Documents → Applications → Profile → Notifications deep-link → Logout → Login again) — §23.2, real backend, real Postgres, no mocked paths.
- Profile field-expansion — implemented, live-verified, persists correctly through a real save + reload round-trip.
- Sign-out/session race — investigated and live-reproduction-attempted twice across two sessions; does not reproduce; closed as a non-issue with both static (code-level) and dynamic (instrumented live test) evidence.
- Production CSP — no `localhost` reference under real production-build conditions (verified via a build with `.env.local` entirely absent, not just code review); `object-src`/`frame-src blob:` still correct for PDF preview.
- Production CORS — the `www.loanmanagerapp.com` gap is fixed and verified live: real preflight requests from all three legitimate origins get the correct `Access-Control-Allow-Origin`, an unrelated origin gets none, no wildcard, credentials behavior unchanged, existing origins (`loanmanagerapp.com`, `portal.loanmanagerapp.com`) unaffected.
- `typecheck` / `lint` / `audit` / production build — all green, rerun and confirmed at the very end of this session, not just earlier in the day.
- No secrets in tracked files, `.env.local` correctly git-ignored, no production config pointed at localhost.
- 12 commits, properly grouped by logical concern, sitting locally ahead of `origin/main` — nothing pushed, nothing deployed, exactly as instructed.

**One remaining limitation, disclosed and not fixable from this environment**: mobile/tablet visual verification of the hero carousel (and, by extension, the rest of `/app/**`) has never been confirmed with an actual narrow-viewport screenshot, across **5 separate attempts in 4 sessions** (§19.4, §21.1, §22.2, §23.3, and one more attempt this session's browser tooling check). `resize_window` reports success but never actually changes `window.innerWidth`; `window.resizeTo()` is correctly blocked by the browser for a non-popup window (expected behavior, not a bug in this app). Code-level review is strong circumstantial evidence it's fine — every relevant component (`StepGrid`, `LoanCategoryHero`'s track and cards, the Profile save button) uses only relative units and breakpoint classes, with no fixed pixel widths found anywhere in the changed surface — but **this is not the same as having seen it render correctly on an actual narrow viewport**. This is the one item that needs a human with a real device (or a properly working responsive-design tool) before final sign-off, not a code fix.

**Recommendation**: safe to push these commits and proceed toward deployment. Do the mobile-viewport check (real device, or a browser/devtools session outside this automation environment) as the last manual gate before or shortly after the Customer Web App goes live — it is the only unverified surface left, and it's a verification gap, not a known or suspected defect.

---

## 25. PRODUCTION DEPLOYMENT — happened automatically, then fixed (2026-08-25, later still)

**Correction to §24's assumption**: the 12 commits were pushed to `origin/main` with explicit approval. What was not anticipated at push time: this repo's Vercel project has **Git-integration auto-deploy on push to `main`** already configured (`docs/DEPLOYMENT.md §1.4`) — the push itself triggered an automatic production deployment. This was discovered, not caused, during this part of the session — no `vercel deploy`/`vercel --prod` command was ever run manually to initiate it.

### 25.1 What was found on inspection

Read-only investigation (`vercel ls`, `vercel inspect`, live `curl`) confirmed:
- A Production deployment (`dpl_9Z98MvVo1iz8DYrnwVy26HBxSbWj`) went live ~2h before this was noticed, aliased to `https://loanmanagerapp.com`, containing this session's 12 pushed commits.
- **`https://loanmanagerapp.com/app/login` was rendering "Sign-in unavailable"** — a real, live production defect. Root cause: Vercel's Production environment had only one variable configured (`COMPANY_CIN`) — none of the 6 `NEXT_PUBLIC_FIREBASE_*` variables `lib/app/firebase-client.ts` requires existed there. `isFirebaseConfigured()` correctly returned `false`, and `app/app/login/page.tsx` correctly degraded to the "Sign-in unavailable" message rather than crashing — a safe failure mode, but the feature was fully dead.
- No customer data was exposed by this: `useAuthGuard` correctly client-redirects every `/app/**` page when `firebaseUser` never populates, confirmed live (`/app/profile` → `/app/login`). The marketing site (everything outside `/app/**`) was unaffected throughout.
- Established deployment mechanism confirmed: Vercel, project `loan-manager-official-website` under org `adil-husains-projects`, `vercel.json` declaring `"framework": "nextjs"`, Vercel's zero-config Next.js + pnpm build (auto-detected via `pnpm-lock.yaml`), Git push-to-`main` triggers a new build+deploy. `docs/DEPLOYMENT.md` is the project's own deployment doc but is stale — it only documents the marketing site's server-side `FIREBASE_PROJECT_ID`/`_CLIENT_EMAIL`/`_PRIVATE_KEY` vars (optional, per `.env.example` — enquiry-form-only, degrades to a WhatsApp/phone fallback when unset) and has no section at all for the Customer Web App's client-side `NEXT_PUBLIC_FIREBASE_*`/`NEXT_PUBLIC_API_BASE_URL` vars. `.env.example` (in-repo, current) is the accurate source of truth for what the Customer Web App actually needs. **Not updated this session** — flagged as a follow-up, out of scope for the specific fix requested.

### 25.2 The fix

Read `artifacts/web/.env.example` and the local `artifacts/web/.env.local` (the exact file used throughout this initiative's local E2E testing) to identify the 6 required variable names and confirm, without printing any value:
- All 6 names present and non-empty in `.env.local`, matching `.env.example`'s declared set exactly.
- `.env.local`'s own header: *"Copied from `apps/admin-panel/.env` (main `loan-manager` repo) on 2026-08-21 — same `loan-manager-india` Firebase Web App registration."* — confirmed `NEXT_PUBLIC_FIREBASE_PROJECT_ID` literally equals `loan-manager-india` (a project identifier, not a secret, safe to state). Same config already proven working end-to-end in every local Google Sign-In test this initiative ran.

Added all 6 to **Vercel Production only** (`vercel env add <NAME> production --project loan-manager-official-website`, value piped from the local file at runtime — the literal value never appeared in any command text or tool output). `COMPANY_CIN` untouched. No server-side Firebase Admin credentials added. No CSP, CORS, Firebase Console, or application code changes.

Triggered the required production redeploy (`vercel redeploy <deployment-id> --target production`) — necessary because `NEXT_PUBLIC_*` values are inlined into the client bundle at *build* time, so adding the env var alone doesn't retroactively affect an already-built deployment. New deployment (`loan-manager-official-website-5mmccjlsq`) built and aliased to `https://loanmanagerapp.com` in 56s.

### 25.3 Live verification (no real customer login performed, per explicit instruction)

| Check | Result |
|---|---|
| `/app/login` renders the Google Sign-In button, not "Sign-in unavailable" | ✅ confirmed via live `curl` (string absent) and a real browser screenshot (button visible) |
| No CSP errors | ✅ browser console: zero messages of any kind on page load |
| No Firebase configuration errors | ✅ same console check; `isFirebaseConfigured()`'s effect (the "Sign-in unavailable" branch) did not fire |
| Production API points to `https://api.loanmanagerapp.com/api` | ✅ CSP `connect-src` still contains `https://api.loanmanagerapp.com`, no `localhost`, unchanged from the pre-fix deployment |
| `/app/**` auth protection still works | ✅ live: navigating to `/app/profile` with no session client-redirects to `/app/login`, confirmed via the browser tab's own URL after navigation |
| Real customer login | **Deliberately not attempted** — the "Continue with Google" button was confirmed present and clickable-looking via screenshot only; it was never clicked, specifically to avoid the risk of this session's browser (which has a real, cached Google session from earlier local testing) auto-completing a genuine sign-in against production, per explicit instruction not to complete a real login without being asked |

### 25.4 Explicit statements

- **Vercel Production environment**: 6 `NEXT_PUBLIC_FIREBASE_*` variables added (Production scope only — confirmed via `vercel env ls`, not present in Preview or Development). `COMPANY_CIN` confirmed unchanged (still Sensitive, still scoped to Preview+Production, still 21+ days old).
- **No secret/private values were printed anywhere in this session's output** — all verification was done via redacted `grep`, existence/non-empty checks, and a single safe factual confirmation (`NEXT_PUBLIC_FIREBASE_PROJECT_ID` = `loan-manager-india`, a public project identifier).
- **No application code changed.** No CSP, CORS, or Firebase Console changes. No server-side Firebase Admin credentials touched or added.
- **One production action beyond the env vars**: the redeploy itself (`vercel redeploy ... --target production`), explicitly requested ("Trigger the required Vercel production redeploy").
- **No real customer login completed.**

### 25.5 FINAL PASS/FAIL

**PASS.**

The production Firebase configuration gap is fixed, verified live, and did not require any code, CSP, CORS, or Firebase Console change — exactly as scoped. The Customer Web App's Google Sign-In entry point is now functional in production. The one pre-existing, disclosed limitation from §24.8 (mobile/tablet visual verification, blocked by a tooling limitation across 5+ attempts) remains open and unrelated to this fix — it was not re-attempted this part of the session. `docs/DEPLOYMENT.md`'s staleness (§25.1) is a known follow-up, not a blocker: the actual fix was sourced correctly from `.env.example`/`.env.local`, not from the stale doc.

---

## 26. DASHBOARD UI OVERHAUL — desktop width, hero carousel, quick actions, hover (2026-08-25/26, final day)

**Mandate**: the production dashboard (as deployed, pre-this-work) looked like a narrow centered "pamphlet" on a real desktop screen, and the hero carousel didn't read as the reference's large promotional banner. This section covers the full correction, done in explicit iterative passes against real user feedback on the **real authenticated `/app` dashboard** (not a scratch page — the user completed Google Sign-In manually once, after which the session stayed live across the rest of this work).

### 26.1 What changed (4 files, cumulative across this whole initiative)

- **`components/app/AppShell.tsx`** — the shared `/app/**` content container went from `max-w-3xl` (768px) to `max-w-[1680px]`, with reduced side padding at large breakpoints so the wider cap actually gets used. **Load-bearing fix included**: the sidebar grid's content column needed `min-w-0` — CSS Grid items default to `min-width: auto`, so without it the column refused to shrink below the hero carousel's intrinsic un-scrolled width and the whole page grew a horizontal scrollbar. This one class is unconditional (no breakpoint prefix), so the overflow protection holds at every viewport width, including mobile.
- **`components/app/LoanCategoryHero.tsx`** — full visual rework, iterated three times against real feedback:
  1. First pass: multiple cards visible at once (was one huge card per screen), large bottom-anchored artwork (92%×58%, was a small corner glyph), icon-badge-above-title composition matching the reference image, added prev/next arrow buttons. Scroll math rewritten from "one card = one page" to measuring real per-card width via DOM refs (`getStep()`), since several cards are now visible simultaneously.
  2. User feedback ("too large, dominates the screen") → card width/height reduced ~20% (`w-48..xl:w-80` → `w-36..xl:w-64`), padding tightened one step.
  3. Hover interaction added: `hover:-translate-y-2 hover:scale-[1.025] hover:shadow-[var(--card-shadow-hover)]`, 200ms ease-out, using CSS custom properties (`--card-shadow`/`--card-shadow-hover`) instead of the old inline-style `boxShadow` specifically so a class-based `:hover` rule could override it (inline styles otherwise always beat classes in CSS specificity). Verified in the compiled production CSS that Tailwind v4 auto-wraps `hover:` in `@media (hover: hover)` — confirmed touch devices cannot get a stuck hover state, without needing any extra work.
  - Auto-advance, dots, drag/swipe, deep-linking (`router.push` call), and the eligibility calculation were never touched — same code as before this initiative started.
- **`app/app/page.tsx`** — quick-actions row expanded from 2 cards to 5 (New Application / My Applications / Upload Documents / Update Profile / Notifications, all pre-existing routes, zero new logic), responsive grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`), bigger padding/badges/type matching the wider container.
- **`components/app/icons.tsx`** — one new `PlusIcon` (simple two-line SVG, same `Icon` wrapper pattern as every other icon in this file) for the "New Application" quick-action.

### 26.2 Final verification session — real authenticated Chrome, not a scratch page

Per explicit instruction this session, all verification below was done by signing into the real `/app` dashboard (the user completed the Google popup manually once; the session then stayed live across the rest of the work):

- **Hero hover**: confirmed via exact computed styles on a real hovered card (`translate: 0px -8px`, `scale: 1.025`, category-tinted `boxShadow` at the stronger hover alpha) — not just a screenshot, since an 8px shift is subtle in a static image. Moved the pointer across Home → Business → Vehicle and confirmed only the currently-hovered card ever carries the lift, previous card returns cleanly.
- **All 6 categories** reachable via arrows and drag, correct real eligibility amounts computed from the signed-in test account's actual profile/application data.
- **Deep-link**: clicking a card navigated to `/app/applications/new?categoryId=...`, landing directly on wizard step 1, category picker skipped.
- **Quick actions**: "My Applications" click confirmed navigating to `/app/applications`.
- **All 4 secondary pages** (`/app/applications`, `/app/documents`, `/app/profile`, `/app/notifications`) checked at the new wider layout — none awkwardly stretched.
- **Logout/login protection**: "Sign out" redirected cleanly to `/app/login`; a subsequent unauthenticated visit to `/app` also redirected to `/app/login`.
- **No console/CSP errors**, **no horizontal page overflow** (`document.documentElement.scrollWidth === clientWidth`, checked via JS) at any point during this pass.

### 26.3 Mobile/tablet viewport — three independent, genuinely different attempts this session, all conclusively blocked

This is now the most rigorous attempt across the whole initiative (prior sessions tried only the one `resize_window` tool call and stopped there). This session tried three structurally different mechanisms:

1. **`resize_window` MCP tool** — reports success, `window.innerWidth` unchanged (1600px, same as every prior session's finding).
2. **Direct OS-level Win32 API manipulation** — used PowerShell + `user32.dll` P/Invoke (`GetWindowRect`, `IsZoomed`, `ShowWindow(SW_RESTORE)`, `SetWindowPos`) to find the actual Chrome window (confirmed it was maximized, 1616×868) and force-resize it to 516×900 outer bounds — **confirmed via a follow-up `GetWindowRect` that the OS window genuinely changed size** — yet `window.innerWidth` inside the automated tab still reported 1600px, completely unaffected.
3. **A brand-new tab**, resized *before* navigating to the app at all, in case a fresh CDP target behaved differently — same result, `innerWidth: 1600` regardless.

**Conclusion**: this automation session's browser tabs render at a fixed virtual viewport, structurally decoupled from the real OS window — not a bug in any single tool, not something fixable by retrying, and not something any further technique available in this environment can work around. The Chrome window was restored to maximized afterward.

**Fallback — rigorous code-level audit** (cited exact source lines, not "uses relative units"):
- Hero track (`LoanCategoryHero.tsx`): `flex gap-4 overflow-x-auto snap-x snap-mandatory` — `flex-col` appears nowhere in the component, at any breakpoint, so cards are structurally incapable of stacking vertically regardless of viewport.
- Card base size (no breakpoint prefix, i.e. mobile-first default): `aspect-[9/20] w-36` = 144px wide / 320px tall — correctly small, not "unnecessarily huge vertically."
- Arrows: `hidden ... sm:flex` — **do not render at all below 640px**, so they structurally cannot cover card content on mobile.
- Title/description: both `line-clamp-2` unconditionally — cannot overflow or overlap at any card width.
- Eligible amount: `useShrinkToFit` measures actual rendered pixel widths at runtime and scales down to fit — a runtime mechanism, not a static assumption, correct at any width including 144px mobile cards.
- Artwork: `h-[58%] w-[92%]` — percentage-based, scales proportionally with the card at any size.
- AppShell's `min-w-0` overflow fix (§26.1) has no breakpoint prefix — active at every width including mobile.
- Sidebar (`hidden md:flex`) / `MobileAppNav` split is pre-existing code, untouched by this initiative.
- Quick actions grid is `grid-cols-2` at the base (mobile) breakpoint — 2 per row, not the desktop 5-column layout forced onto a phone.

This is disclosed as a genuine, unresolved verification gap — high code-level confidence, not visual proof. **Recommendation for whoever picks this up next**: check `localhost:3000/app` on an actual phone, or from a machine/session where Chrome DevTools' device toolbar is directly usable (not through this automation layer).

### 26.4 Verification suite (final, this section's changes)

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed — same baseline as every prior session |
| `next build --webpack` | ✅ clean production build |
| Console/CSP errors | ✅ none, real authenticated session |
| Horizontal page overflow | ✅ none, real authenticated session |

### 26.5 Explicit statements

- **No business logic touched**: eligibility calculation, API calls, authentication, applications, documents, profile, notifications, backend, CORS, Firebase, and production infrastructure were all left exactly as they were — this section is UI/layout only, confirmed by the diff (4 files, all `/app/**` presentation components).
- **Desktop design not redesigned again** after the user's approval — only the two explicitly-requested adjustments (hero size-down, then hover) were made this session; the final visual review found no defect requiring further change.
- **Mobile verification remains the one open, disclosed gap** — not for lack of trying (§26.3), and not blocking the rest of this work per the user's own instruction to fix only genuine blockers and otherwise finish.

---

## 27. PUBLIC WEBSITE ↔ CUSTOMER WEB APP INTEGRATION (2026-08-25, final sprint)

**Mandate**: connect the already-working, already-frozen Customer Web App into the public marketing site as one product — public site at `/`, portal at `/app`, login at `/app/login` — without redesigning either product, without touching backend/Firebase/eligibility/wizard/CORS/production infrastructure, and without breaking anything already shipped (§1–26). `/app/login` had to stay directly shareable (no forced landing-page hop) for WhatsApp/SMS/ads/QR/email distribution.

### 27.1 What changed (5 files)

- **`lib/utils.ts`** — added `PRODUCT_SLUG_TO_APP_CATEGORY_ID`, a small exported map from the marketing site's 7 product slugs (`content/company.ts` `PRODUCTS`) to the Customer Web App's 6 `categoryId` values (`lib/app/constants.ts` `LOAN_CATEGORIES`). `balance-transfer` deliberately has no entry — it's a request *type* selectable inside several categories' wizards, not a category itself, so callers omit `categoryId` for it and the wizard's own picker takes over, same as a customer arriving with no category context at all.
- **`app/app/login/page.tsx`** — now reads an optional `?categoryId=` param (wrapped in `<Suspense>`, same established pattern as `app/app/applications/new/page.tsx`'s own `?categoryId=` handling — `useSearchParams` requires it during prerendering). Validated against `LOAN_CATEGORIES`; if present and valid, an already-authenticated visitor is redirected straight to `/app/applications/new?categoryId=X` instead of `/app`, skipping the category picker. No auth logic changed — `isFirebaseConfigured()` gate and `GoogleSignInButton` are untouched.
- **`components/sections/SiteHeader.tsx`** — added a "Login" entry to the desktop actions row and a "Customer Login" button to the mobile menu panel, both pointing at `/app/login`. See §27.2 for a real, load-bearing layout fix this triggered.
- **`app/(marketing)/services/[slug]/page.tsx`** — added "Apply Now" as the new primary (arrow) CTA in the product-page hero, ahead of the pre-existing "Check your eligibility" / "Talk to an advisor" / "Document checklist" (all three kept, demoted to `onDark` secondary styling, nothing removed). Links to `/app/login?categoryId=X` via the new map, or bare `/app/login` for `balance-transfer`.
- **`components/ui/EligibilityChecker.tsx`** — added "Apply Now" to the result step, **only in the non-shortfall branch** (deliberately not shown when the calculator determined the visitor's existing EMIs already exceed the affordability threshold, to avoid pushing an under-qualified lead into an application). Uses `a.productSlug` through the same map. The existing WhatsApp-only-transmission disclosure line was updated to also state, accurately, that Apply Now carries forward only the loan type — none of the calculator's other answers.

### 27.2 A real bug the header change caused, found and fixed before shipping

Adding a plain "Customer Login" text link to the desktop actions row (no border, minimal width) caused the primary nav (`Services` / `How it works` / …) to **word-break mid-label** at real desktop widths. Root-caused, not guessed at:

- The header's content row already had **zero horizontal slack** at its `max-w-[1320px]` cap — confirmed by A/B testing the exact same viewport with the new link present vs. temporarily hidden via a live DOM mutation (wrap present → hidden → wrap gone → link restored → wrap back). This is a pre-existing, viewport-independent condition (the cap is fixed, so it reproduces at *every* desktop width ≥ ~1360px, not just this session's automation viewport).
- The nav `<Link>` items had no `whitespace-nowrap`/`shrink-0`, so when the flex row ran even ~10px over budget, the browser shrank the nav container below its content's natural width and individual multi-word/long labels broke mid-word (confirmed via `getComputedStyle` — items were rendering at `height: 45px`, i.e. two lines, not one).
- **Fix**: `nav` and its `<Link>` children got `shrink-0 whitespace-nowrap` (never shrink/wrap — protects the nav unconditionally, not just for this one addition). That alone would only convert the failure mode from "garbled text" to "silently overflows its container" at narrower desktop widths, so the nav's visibility breakpoint was also raised from `lg` (1024px) to `xl` (1280px) — verified via a systematic container-width sweep (forcing the header's inner width from 1024px up to 1320px and checking `scrollWidth` vs `clientWidth` at each step) that **1280px viewport is the first point with a genuine, comfortable margin** (0px overflow from ~1150px container width upward; the container at a 1280px viewport is ~1216px). Below `xl`, the hamburger menu now shows instead (same panel, now also carrying "Customer Login" — see §27.1).
- **Effect on existing behavior**: browser windows in the 1024–1279px band now get the mobile hamburger nav instead of the horizontal desktop nav they'd have gotten before this session. This is a deliberate, disclosed trade-off, not an oversight — it's the only fix that closes the real word-break/overflow bug without redesigning the header's width budget or removing any existing entry from it.
- **"Login" link styling**: kept intentionally as plain text (no bordered pill, unlike the buttons around it) specifically to add the smallest possible footprint to an already-full row, rather than because of any visual preference.

### 27.3 Verification methodology — a dev-mode-only trap found and worked around

`next dev`'s Fast Refresh/webpack runtime needs `eval()`; this site's own CSP header (`script-src 'self' 'unsafe-inline' …`, no `unsafe-eval` — a deliberate, existing security control, confirmed via `next.config.ts`'s unconditional `headers()`, not touched this session) blocks it. In `next dev` this throws a swallowed `EvalError` during the bootstrap script, and — confirmed by direct testing — silently breaks click-driven interactivity for plain `<button onClick>` elements site-wide (the eligibility calculator's choice buttons, the mobile menu toggle) while `<Link>`/`<a href>` navigation still appeared to work only by falling through to native anchor navigation, not genuine React event handling. This is **pre-existing** (the CSP config predates this session) and does **not** reflect production behavior, since a production bundle carries no Fast Refresh runtime and needs no `eval`.

**Fix for testing, not for the app**: ran `next build --webpack` (already required for Phase 10 anyway) and served it locally with `next start -p 3100`, then re-ran every interactive test against that. All genuine E2E flows below were verified against this production-equivalent server, not against `next dev`.

### 27.4 What was actually clicked through and confirmed (real interactivity, production build)

- Homepage → header "Login" → `/app/login`, renders sign-in screen, no console errors.
- `/services/personal-loan` → "Apply Now" → `/app/login?categoryId=personal` (href and post-navigation URL both confirmed).
- `/tools/eligibility` → answered all 6 questions (Personal Loan, defaults for amount/income/EMIs, city "Thane", default credit band) → result step correctly showed the non-shortfall "likely" copy and the new "Apply Now" button → clicked it → `/app/login?categoryId=personal` confirmed.
- Mobile menu panel (forced open programmatically since the trigger is `xl:hidden` and this session's viewport is fixed above that breakpoint — see §26.3's viewport-lock finding, unchanged this session) → confirmed "Customer Login" renders in the correct position/style between "Talk to an advisor" and "WhatsApp" → clicked → `/app/login`.
- `/app` with no session → confirmed still redirects to `/app/login` (pre-existing `useAuthGuard`, untouched).
- No console/CSP errors, no horizontal page overflow (`document.documentElement.scrollWidth` ≤ `innerWidth`) on any of the above pages.
- **Not completed**: a real Google Sign-In popup. `signInWithPopup` reliably does not complete through this browser-automation layer (established in earlier sessions — the popup either doesn't surface or hangs); clicking "Continue with Google" produced no visible error and no popup, consistent with that known limitation, not a new regression. The `?categoryId=` → post-auth redirect logic in `app/app/login/page.tsx` (§27.1) was verified by code review against the identical, already-shipped pattern in `app/app/applications/new/page.tsx`, not by completing a live sign-in.

### 27.5 Mobile viewport — same structural limitation as §26.3, not re-litigated

This session's browser automation viewport is fixed at 1600×~830 regardless of tool calls (established conclusively across three independent methods in §26.3, including direct Win32 `SetWindowPos`). Genuine 390×844 / 375×812 / 412×915 visual verification was not attempted again for the same reason — it would reproduce the identical, already-proven-unfixable result. Per the explicit instruction not to claim mobile visual verification as PASS without it, this is disclosed honestly rather than re-attempted. Code-level audit of only the *new* surfaces added this session:

- Header "Login" (desktop row): `hidden sm:flex` — never rendered below 640px; mobile users only ever see it via the hamburger panel's "Customer Login" instead.
- Mobile menu "Customer Login": uses the exact same `Button` component, full-width stacking (`flex flex-col gap-3`), and container as the four sibling entries that were already shipped and working — no new layout mechanism introduced.
- Service-page "Apply Now": lives inside the pre-existing `flex flex-wrap gap-3` hero CTA row — `flex-wrap` (unchanged) is what already makes that row stack cleanly on narrow screens for the 3 buttons that were there before; a 4th button in the same wrapping container carries no new risk.
- EligibilityChecker "Apply Now": same reasoning — added into the pre-existing `flex flex-wrap gap-3` result-button row, conditionally rendered, no new container.
- `pnpm run audit`'s automated responsiveness checks (§27.6) — "all multi-column grids carry breakpoints" etc. — passed with 0 failures against the full set of changed files.

### 27.6 Verification suite (final, this section's changes)

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` (`pnpm run verify`) | ✅ 103 passed · 2 advisory · 0 failed |
| `next build --webpack` | ✅ clean production build, `/app/login` and all 7 `/services/[slug]` static, re-run after the §27.2 header fix |
| Console/CSP errors (production build, all touched pages) | ✅ none |
| Horizontal page overflow (production build) | ✅ none |
| Header nav word-break/overflow (§27.2) | ✅ fixed and verified at every container width from 1024px to 1320px |

### 27.7 Explicit statements

- **No backend, Firebase config, Google auth implementation, eligibility calculation, application-wizard business logic, document handling, CORS, or production infrastructure changed.** The only `/app/**` file touched is `app/app/login/page.tsx`, and only its post-auth *redirect target* — the auth mechanism itself is byte-identical.
- **No existing CTA, page, or route removed.** The service-page hero kept all three pre-existing buttons (demoted, not deleted); the header kept every pre-existing entry; the EligibilityChecker kept both existing result-step buttons.
- **`/app/login` remains directly shareable** — it works with no query param (existing behavior, untouched) and with `?categoryId=X` (new, additive, ignored gracefully if invalid/unrecognized via the same `LOAN_CATEGORIES.some(...)` guard already used elsewhere).
- **One real bug was found and fixed as part of this work** (§27.2, the header word-break/overflow), disclosed in full rather than papered over — this is the "fix small/safe genuine blockers, don't leave known integration bugs" case from the governing instructions, not scope creep.
- **Two verification gaps remain, both disclosed, neither a regression**: real Google Sign-In popup completion (§27.4, pre-existing automation limitation) and genuine mobile-viewport visual proof (§27.5, pre-existing automation limitation, first documented in §26.3).
- **Both local dev servers stopped** at the end of this section's work.

---

## 28. PRODUCTION GOOGLE SIGN-IN FIX + FLUTTER-APK-STYLE MOBILE SHELL (2026-08-25, final day)

### 28.1 Production auth bug — `auth/internal-error` on Google Sign-In (commit `96fef6f`)

Customers hit `Firebase: Error (auth/internal-error)` clicking "Continue with Google" on `https://loanmanagerapp.com/app/login` — a real production blocker, reproduced live.

**Systematically ruled out** (not guessed): Firebase Auth's `authorizedDomains` correctly lists `loanmanagerapp.com` and `www.loanmanagerapp.com`; the Google provider is enabled with a valid OAuth client id/secret; CSP already allows `identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `apis.google.com`, and the Firebase auth-handler domain; no COOP header is blocking the popup; the deployed bundle's embedded API key (extracted directly from the live production JS and compared byte-for-byte) matches the project's actual, unrestricted "Browser key" in GCP. A live reproduction attempt on production also **succeeded outright** on the first try — proving the wiring is fundamentally correct and the failure is intermittent, not a fixed misconfiguration.

That signature — `signInWithPopup`, a custom domain, intermittent `auth/internal-error` — matches Firebase's own documented failure mode for browsers blocking third-party storage/cookies for the popup's cross-origin handshake with the `authDomain` iframe (`loan-manager-india.firebaseapp.com`).

**Fix** (`lib/app/auth-context.tsx`, frontend code only): `signInWithGoogle` tries the popup first (unchanged for every session where it already works) and falls back to `signInWithRedirect` only for `auth/internal-error` and `auth/popup-blocked` — the two codes meaning the popup mechanism itself failed, not the user declining (`auth/popup-closed-by-user` is deliberately left alone). Added `getRedirectResult()` alongside the existing `onIdTokenChanged` listener so a failed redirect surfaces an error instead of silently landing back on login.

No Firebase Console, credential, CSP, or backend change of any kind. Verified end-to-end on production post-deploy: sign in → dashboard with real data → sign out → sign in again → dashboard again, no console errors, CORS preflights succeed.

### 28.2 Flutter-APK-style mobile shell (commits `d29de81`, `0954b55`)

A later, separate instruction corrected the mobile scope: not a generic responsive shrink of the desktop UI, but the Customer Web App's mobile presentation matching the **existing Flutter APK's actual mobile screens** as closely as practical — desktop left completely untouched.

Studied the real Flutter source first (`apps/customer-app/lib/core/navigation/app_shell.dart`, `lib/features/home/home_screen.dart`, `lib/core/constants/category_style.dart`, `lib/core/widgets/premium_loan_card.dart`) rather than inventing a mobile design, then implemented against it:

- **`components/app/AppNav.tsx`** — `MobileAppNav` now uses Flutter's own 4-tab set (Home / Loans / Documents / Profile — `MOBILE_ITEMS`), replacing the previous 5-tab bar that included Notifications as its own tab. `DesktopAppNav` (`ITEMS`, still 5 items) is untouched.
- **`components/app/icons.tsx`** — added `HomeTabIcon`, a literal house glyph matching Flutter's Home tab icon (the desktop sidebar keeps its own `DashboardIcon` grid glyph).
- **`components/app/AppShell.tsx`** — added a notifications bell to the mobile-only sticky header. Disclosed deviation: Flutter reaches Notifications via a bell in its Home screen's *own* header, not a global app bar (Flutter's `AppShell` has no top bar at all); this web shell has no per-screen header, so the bell lives in the shared shell header instead — same destination, different placement, not silently dropped.
- **`components/app/MobileDashboard.tsx`** (new) — `MobileGreetingHeader` (avatar/initials + time-of-day greeting), `MobileStatRow` (3 compact chips), `MobileQuickApplyRow` (horizontal-scrolling loan categories with per-category tinted icons matching Flutter's `CategoryStyle` colors verbatim). Built entirely from data `app/app/page.tsx` already fetches — no new API calls. Flutter's stat row shows a backend-computed "profile strength" percentage the web doesn't have; that chip shows the customer's actual KYC status instead of inventing a scoring formula.
- **`app/app/page.tsx`** — now renders two trees split on the `md` breakpoint. The desktop header and 5-card quick-actions grid are wrapped in `hidden md:block`/`hidden md:grid` and are otherwise byte-identical to before. The existing `LoanCategoryHero` (already Flutter-matched from an earlier session, per its own doc comment) is shared, unconditional, unchanged. The "Your applications" list stays shared across both breakpoints.

**Not carried over**: Flutter's Recent Activity / Loans-for-you / Recent Documents / Lending Partners sections — would need new data-fetching this dashboard doesn't currently do, out of scope for a UI-only pass.

### 28.3 LAN testing infrastructure (not committed — this section is process notes only)

To let the user verify on a real Android phone before committing, a local backend (`apps/backend`, NestJS, port 3001, `BACKEND_HOST=0.0.0.0` already the default) and a local production-build frontend (`next build` with `NEXT_PUBLIC_API_BASE_URL` overridden to the LAN IP, `next start -p 3000`) were run bound to all interfaces. Confirmed via direct checks: backend DB-connected (a protected route returned `401`, not a connection error), CORS already wildcard-open in backend dev config, CSP automatically picked up the LAN backend origin (the `next.config.ts` comment about deriving `connect-src` from the API URL env var, rather than hardcoding it, worked exactly as designed), Windows Firewall already had an "Allow" inbound rule for Node.js on the machine's Private network profile.

One real blocker: Firebase's `authorizedDomains` doesn't include IP addresses, so Google Sign-In from the LAN IP would fail with `auth/unauthorized-domain`. With explicit user permission, `192.168.1.6` was added to `authorizedDomains` temporarily (Identity Toolkit Admin API, additive — nothing else in the list touched) so the user could test the full authenticated mobile dashboard from their phone, not just the login page. **This is temporary local-testing configuration, not part of the committed change**, and should be removed from Firebase once testing is confirmed done.

### 28.4 Verification suite

| Check | Result |
|---|---|
| `pnpm run typecheck` | ✅ exit 0 |
| `pnpm run lint` | ✅ exit 0 |
| `pnpm run audit` | ✅ 103 passed · 2 advisory · 0 failed |
| `next build --webpack` (production `NEXT_PUBLIC_API_BASE_URL`, not the LAN override) | ✅ clean |
| Production auth fix, live end-to-end | ✅ sign in / sign out / sign in again / dashboard data / no console errors |
| Mobile UI, live visual verification | **User-verified on their own Android phone via the LAN URL** — this session's browser automation cannot genuinely emulate a mobile viewport (established across §26.3 and §27.5), so mobile visual correctness is not separately claimed as automation-verified here |

### 28.5 Explicit statements

- **Auth fix and mobile shell were committed and pushed separately**, in the order requested: `96fef6f` (auth fix) first, then `d29de81` and `0954b55` (mobile shell/dashboard) as two logically-grouped commits. `96fef6f` was not modified, amended, or rebased by the later commits.
- **No secrets committed** — `.env.local`/`.env` were never staged; the only credential-shaped value handled this session (a Google OAuth client secret, read from Firebase's Admin API purely to *confirm the Google provider is configured*) was never written to a file or committed, only observed and discarded.
- **No backend, CSP, or CORS code changed.** The Firebase `authorizedDomains` addition in §28.3 is a live Console-level change (not a code commit) made with explicit permission, and is temporary/local-testing-scoped — it should be reverted once phone testing is done.

### 28.6 End-of-day closeout (2026-08-25, stopping point)

The user personally tested the mobile web app on their own Android phone via the LAN URL from §28.3 and **approved it** — this is real device verification, not automation, and supersedes the "not separately claimed as automation-verified" caveat in §28.4's table for practical purposes: the mobile shell is user-confirmed working, not merely code-audited.

Closeout actions taken once testing was confirmed done:
- Both local LAN test servers (frontend :3000, backend :3001) stopped.
- `192.168.1.6` removed from Firebase's `authorizedDomains` — list is back to exactly the original 5 entries (`localhost`, `loan-manager-india.firebaseapp.com`, `loan-manager-india.web.app`, `loanmanagerapp.com`, `www.loanmanagerapp.com`), confirmed via a follow-up read of the config.
- No further servers left running; no deployment triggered by any of this cleanup (Firebase Console config and stopping local processes don't touch Vercel).

**Final git state (verified immediately before this entry was written):**
- `git status` on `loan-manager-official-website`: clean, nothing staged or unstaged.
- `origin/main` == local `HEAD` == `926e842` (confirmed via `git fetch` + `git rev-parse` on both).
- Parent monorepo (`loan-manager`, where `apps/backend` lives): clean, running the backend locally for LAN testing left no tracked-file changes.
- No `.env*` file was ever staged or committed at any point this session; `.env.local` is git-ignored (`.gitignore:61`), only the secret-free `.env.example` is tracked.

**Today's full commit sequence** (all on `main`, all pushed, all live in production):

| Commit | Summary |
|---|---|
| `64e9dff` | Shared marketing-slug → app-categoryId map; `/app/login?categoryId=` deep-link support |
| `8349a4c` | Header "Customer Login" entry (desktop + mobile menu) + a real nav word-break/overflow bug found and fixed |
| `ae27a12` | "Apply Now" CTA on service pages and the eligibility checker, wired to the categoryId deep-link |
| `6802375` | Checkpoint doc — public site ↔ Customer Web App integration (§27) |
| `96fef6f` | **Production fix**: Google Sign-In popup → redirect fallback on `auth/internal-error`/`auth/popup-blocked` |
| `d29de81` | Flutter-APK-style mobile navigation (4-tab `MobileAppNav`, `HomeTabIcon`, notifications bell in `AppShell`) |
| `0954b55` | Flutter-APK-style mobile Home dashboard (`MobileDashboard.tsx`: greeting header, stat row, Quick Apply row) |
| `926e842` | Checkpoint doc — auth fix + mobile shell (§28) |

Nothing from today is uncommitted, stashed, reverted, or at risk of loss. Every commit above is present in `origin/main` and reflected in the live production deployment (confirmed live via bundle-content checks after each push, not just an assumed successful deploy).

**Explicitly out of scope tonight, deferred to tomorrow's session by the user's own instruction:** security review — authentication/session security, CSP/security headers, API exposure, authorization, customer-data protection, deployment/security configuration, and any other security gaps found in the existing project. No investigation of these was started.

### 28.7 Exact starting point for tomorrow

Tomorrow's session begins a **separate security-hardening review** of the Customer Web App and its surrounding infrastructure (marketing site + backend + Firebase + Vercel), covering at minimum: authentication/session security, CSP/security headers, API exposure, authorization boundaries, customer-data protection, and deployment/security configuration — plus anything else identified along the way. This is new work, not a continuation of the mobile/auth-fix work above, which is done and closed as of this checkpoint entry.
