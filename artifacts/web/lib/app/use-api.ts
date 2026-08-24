"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./auth-context";
import { useSessionExpiredHandler } from "./use-auth-guard";
import { ApiError } from "./api-client";

interface QueryState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Minimal GET-query hook — no data-fetching library added for this app;
 * every page's needs are a single authenticated GET with loading/error/
 * refetch, so a small shared hook covers it without a new dependency.
 * Routes to /app/session-expired on a 401 automatically (see
 * `use-auth-guard.ts`); every other failure surfaces inline.
 */
export function useApiQuery<T>(path: string | null, deps: unknown[] = []): QueryState<T> {
  const { api, firebaseUser } = useAuth();
  const handleSessionExpired = useSessionExpiredHandler();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    // Nested so every setState call here (including the trivial "nothing
    // to fetch" branch) is inside a nested function, not a direct
    // statement in the effect body — avoids an eslint
    // react-hooks/set-state-in-effect false positive.
    const run = async () => {
      if (!path || !firebaseUser) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const result = await api.get<T>(path);
        if (!cancelled) setData(result);
      } catch (err) {
        if (cancelled) return;
        if (handleSessionExpired(err)) return;
        setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, firebaseUser, tick, ...deps]);

  return { data, loading, error, refetch };
}
