/**
 * Direct browser → NestJS backend calls — no Next.js API route/BFF proxy.
 * This keeps `firebase-admin` and every secret entirely out of `/app/**`'s
 * client bundle and out of any server surface it doesn't have. The backend
 * (`FirebaseAuthGuard` + `SyncUserGuard` + `RolesGuard(CUSTOMER)` — see the
 * main monorepo's `apps/backend/src/auth/guards/*`) is the real
 * authorization boundary; this client only attaches the token and surfaces
 * failures cleanly.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api.loanmanagerapp.com/api";

export class ApiError extends Error {
  constructor(
    public status: number,
    public body: unknown,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Thrown specifically on a 401 — callers route to /app/session-expired, not a generic error state. */
export class SessionExpiredError extends ApiError {
  constructor(body: unknown) {
    super(401, body, "Your session has expired. Please sign in again.");
    this.name = "SessionExpiredError";
  }
}

type GetIdToken = () => Promise<string | null>;

export interface ApiClient {
  get<T>(path: string, params?: Record<string, string | undefined>): Promise<T>;
  post<T>(path: string, body?: unknown): Promise<T>;
  patch<T>(path: string, body?: unknown): Promise<T>;
  delete<T>(path: string): Promise<T>;
  /** Multipart upload — the one non-JSON request this app makes (`POST /v1/documents`). */
  postForm<T>(path: string, form: FormData): Promise<T>;
  /**
   * Raw response for binary content (`GET /v1/documents/:id/content`).
   * Implemented and ready, but not called anywhere yet — document
   * preview/download in the Documents page (app/app/documents/page.tsx) is
   * an explicit follow-up, not a gap in this client.
   */
  getBlob(path: string): Promise<Blob>;
}

async function parseJsonSafely(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function messageFromBody(body: unknown, fallback: string): string {
  if (body && typeof body === "object" && "message" in body) {
    const m = (body as { message: unknown }).message;
    if (typeof m === "string") return m;
    if (Array.isArray(m) && m.every((x) => typeof x === "string")) return m.join(" ");
  }
  return fallback;
}

/**
 * `getIdToken` is a function, not a stored token — it's called fresh on
 * every request so a refreshed Firebase ID token is always used, and so
 * nothing here ever caches a token itself (see `auth-context.tsx`).
 */
export function createApiClient(getIdToken: GetIdToken): ApiClient {
  async function request<T>(
    path: string,
    init: RequestInit & { isForm?: boolean } = {},
  ): Promise<T> {
    const token = await getIdToken();
    const headers = new Headers(init.headers);
    if (token) headers.set("Authorization", `Bearer ${token}`);
    if (!init.isForm && init.body !== undefined) headers.set("Content-Type", "application/json");

    const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });

    if (res.status === 401) {
      throw new SessionExpiredError(await parseJsonSafely(res));
    }
    if (!res.ok) {
      const body = await parseJsonSafely(res);
      throw new ApiError(res.status, body, messageFromBody(body, `Request failed (${res.status}).`));
    }
    if (res.status === 204) return undefined as T;
    return (await parseJsonSafely(res)) as T;
  }

  return {
    get(path, params) {
      const qs = params
        ? "?" +
          new URLSearchParams(
            Object.entries(params).filter((e): e is [string, string] => e[1] !== undefined),
          ).toString()
        : "";
      return request(`${path}${qs}`, { method: "GET" });
    },
    post(path, body) {
      return request(path, { method: "POST", body: body !== undefined ? JSON.stringify(body) : undefined });
    },
    patch(path, body) {
      return request(path, { method: "PATCH", body: body !== undefined ? JSON.stringify(body) : undefined });
    },
    delete(path) {
      return request(path, { method: "DELETE" });
    },
    postForm(path, form) {
      return request(path, { method: "POST", body: form, isForm: true });
    },
    async getBlob(path) {
      const token = await getIdToken();
      const headers = new Headers();
      if (token) headers.set("Authorization", `Bearer ${token}`);
      const res = await fetch(`${API_BASE_URL}${path}`, { headers });
      if (res.status === 401) throw new SessionExpiredError(await parseJsonSafely(res));
      if (!res.ok) throw new ApiError(res.status, null, `Request failed (${res.status}).`);
      return res.blob();
    },
  };
}
