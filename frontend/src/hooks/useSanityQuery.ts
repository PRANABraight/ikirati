import { useCallback, useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanity';

interface SanityQueryState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  retry: () => void;
}

// A hung request would otherwise leave skeletons up forever.
export const FETCH_TIMEOUT_MS = 10_000;

export function useSanityQuery<T>(query: string): SanityQueryState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timedOut = false;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, FETCH_TIMEOUT_MS);
    setLoading(true);
    setError(null);

    sanityClient
      .fetch<T>(query, {}, { signal: controller.signal })
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          timedOut
            ? new Error('Request timed out')
            : err instanceof Error
              ? err
              : new Error(String(err))
        );
        setLoading(false);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { data, loading, error, retry };
}
