# Environment & Firebase Setup

Everything required to run and deploy the Loan Manager website.

---

## 1. Environment variables

The website holds **no** customer data. It has exactly three secrets, all
server-side. There are no `NEXT_PUBLIC_*` variables by design — nothing here is
safe to expose to a browser.

| Variable | Required | Where it comes from |
|---|---|---|
| `FIREBASE_PROJECT_ID` | Yes | Firebase console → Project settings → General |
| `FIREBASE_CLIENT_EMAIL` | Yes | Service account JSON → `client_email` |
| `FIREBASE_PRIVATE_KEY` | Yes | Service account JSON → `private_key` |

### Local

```bash
cp .env.example .env.local
```

```bash
FIREBASE_PROJECT_ID=loan-manager-xxxxx
FIREBASE_CLIENT_EMAIL=website-enquiries@loan-manager-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
```

**The private key must be double-quoted with literal `\n` sequences.** The code
converts them back with `.replace(/\\n/g, "\n")`. An unquoted key, or one with
real newlines, will fail to parse at runtime.

`.env.local` is gitignored. **Never commit a service account key.**

---

## 2. Firebase setup

Your Firestore database is already in **`asia-south1` (Mumbai)**, so Indian data
residency is satisfied. A Firestore location is permanent — do not create a
second database in another region.

### 2.1 Create a dedicated service account

Do not reuse the app's service account. The website needs one narrow permission
and nothing else.

1. Firebase console → **Project settings → Service accounts**
2. **Manage service account permissions** → Google Cloud IAM
3. **Create service account**
   - Name: `website-enquiries`
   - Description: `Website enquiry intake — write-only to enquiries collection`
4. Grant role: **Cloud Datastore User** (`roles/datastore.user`)
   - Do **not** grant Owner, Editor, or Firebase Admin
5. **Keys → Add key → JSON**, download once, then store it in your password
   manager and delete the local copy

### 2.2 Firestore security rules

The website writes through the Admin SDK, which bypasses rules entirely. Rules
therefore exist to guarantee that **no browser can ever reach this data** —
including a future developer who wires up the client SDK by mistake.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Website enquiries. Server-side Admin SDK only.
    // No client, authenticated or not, may read or write here.
    match /enquiries/{id} {
      allow read, write: if false;
    }

    // Customer app data — owned by the app, not the website.
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    // Default deny.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

Deploy: `firebase deploy --only firestore:rules`

### 2.3 The `enquiries` collection

Created automatically on first write. Document shape:

```jsonc
{
  "name": "…",
  "phone": "…",
  "city": "…",
  "product": "home-loan",
  "message": "…",                 // optional
  "consentProcessing": true,
  "consentMarketing": false,
  "source": "website",
  "status": "new",
  "createdAt": "2026-08-01T…Z",
  "consentRecord": {              // DPDP evidence
    "processing": true,
    "marketing": false,
    "capturedAt": "2026-08-01T…Z",
    "policyVersion": "2026-07-20"
  }
}
```

### 2.4 Recommended index

For the CRM view:

```
Collection: enquiries
Fields: status (ASC), createdAt (DESC)
```

### 2.5 Retention

Firestore does not expire documents on its own. Under DPDP you must not keep
enquiry data longer than the stated purpose requires.

**Set a TTL policy** on a `expiresAt` field, or run a scheduled Cloud Function
that removes `enquiries` documents older than your published retention period.
Whatever you choose must match what `/legal/privacy-policy` says.

---

## 3. Verifying the connection

```bash
npm run dev
```

Open `/contact`, submit a test enquiry, and confirm:

1. The success state renders
2. A document appears in Firestore → `enquiries`
3. `consentRecord` is populated
4. **No** Firebase network calls appear in the browser Network tab — all
   traffic goes to your own origin

If the write fails, the form degrades to WhatsApp and phone rather than losing
the message. Test that path too by temporarily using an invalid key.

---

## 4. Security posture

| Control | Implementation |
|---|---|
| Client SDK | Never loaded. Audit fails the build if it appears |
| Credentials | Server environment only |
| Firestore rules | Deny-all on `enquiries` |
| Validation | Zod schema, server-side, unknown fields rejected |
| Spam | Honeypot field, silently rejected |
| Consent | Required, unbundled, never pre-ticked, recorded with policy version |
| PII in logs | None. Errors are caught and returned as generic messages |
| Data residency | `asia-south1` (Mumbai) |

---

## 5. Key rotation

Rotate the service account key every 90 days:

1. Create a new key in Google Cloud IAM
2. Update `FIREBASE_PRIVATE_KEY` in Vercel (all environments)
3. Redeploy
4. Confirm an enquiry writes successfully
5. **Then** delete the old key

Never delete the old key first — a failed deploy would take the form down.
