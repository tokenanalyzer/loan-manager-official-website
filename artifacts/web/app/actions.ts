"use server";

import { z } from "zod";

/**
 * ENQUIRY INTAKE
 *
 * The website stores nothing. This runs server-side only, validates strictly,
 * and writes through the Firebase Admin SDK to Firestore (asia-south1) where
 * the existing CRM pipeline picks it up.
 *
 * No Firebase client SDK is ever loaded in the browser; Firestore rules deny
 * all client access to `enquiries`.
 */

const Enquiry = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  city: z.string().trim().min(2).max(60),
  product: z.enum([
    "home-loan",
    "loan-against-property",
    "business-loan",
    "personal-loan",
    "education-loan",
    "vehicle-loan",
    "balance-transfer",
  ]),
  message: z.string().trim().max(1000).optional(),
  // Consent is specific, unbundled and never pre-ticked.
  consentProcessing: z.literal(true, {
    errorMap: () => ({ message: "We need your consent to process this enquiry." }),
  }),
  consentMarketing: z.boolean().default(false),
  // Honeypot — must stay empty.
  company: z.string().max(0).optional(),
});

export type EnquiryResult =
  | { ok: true }
  | { ok: false; error: string; fields?: Record<string, string> };

export async function submitEnquiry(formData: FormData): Promise<EnquiryResult> {
  const raw = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    product: formData.get("product"),
    message: formData.get("message") || undefined,
    consentProcessing: formData.get("consentProcessing") === "on",
    consentMarketing: formData.get("consentMarketing") === "on",
    company: formData.get("company") || "",
  };

  const parsed = Enquiry.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fields[key]) fields[key] = issue.message;
    }
    return { ok: false, error: "Please check the highlighted fields.", fields };
  }

  const { company: _honeypot, ...data } = parsed.data;

  try {
    const { getFirestore } = await import("firebase-admin/firestore");
    const { getApps, initializeApp, cert } = await import("firebase-admin/app");

    if (!getApps().length) {
      const projectId = process.env.FIREBASE_PROJECT_ID;
      const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
      const privateKey = process.env.FIREBASE_PRIVATE_KEY;
      if (!projectId || !clientEmail || !privateKey) {
        throw new Error("Firebase credentials are not configured.");
      }
      initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey: privateKey.replace(/\\n/g, "\n"),
        }),
      });
    }

    await getFirestore()
      .collection("enquiries")
      .add({
        ...data,
        source: "website",
        status: "new",
        createdAt: new Date().toISOString(),
        // DPDP evidence: consent you cannot prove is consent you do not have.
        consentRecord: {
          processing: data.consentProcessing,
          marketing: data.consentMarketing,
          capturedAt: new Date().toISOString(),
          policyVersion: "2026-07-20",
        },
      });
    return { ok: true };
  } catch {
    // Never lose the person's message — degrade into a working conversation.
    return {
      ok: false,
      error: "We could not submit that. Please WhatsApp or call us and we will pick it up straight away.",
    };
  }
}
