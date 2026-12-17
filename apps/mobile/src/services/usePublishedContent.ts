import { useEffect, useState } from 'react';

export function usePublishedContent<T>(
  path: string | null,
  parse: (response: unknown) => T | undefined,
): T | undefined {
  const base = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/$/, '');
  const url = base && path ? base + '/v1/content/' + path : null;
  const [remote, setRemote] = useState<{ url: string; value: T }>();

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    void fetch(url, { signal: controller.signal })
      .then(response => response.ok ? response.json() : undefined)
      .then(body => {
        if (controller.signal.aborted) return;
        const value = parse(body);
        if (value !== undefined) setRemote({ url, value });
      })
      .catch(() => {}) // The shipped content remains available offline.
      .finally(() => clearTimeout(timeout));
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [url, parse]);

  return remote?.url === url ? remote?.value : undefined;
}
