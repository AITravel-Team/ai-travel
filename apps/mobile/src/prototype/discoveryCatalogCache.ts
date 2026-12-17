import type { DiscoveryCatalogState } from '../features/discovery/discoveryState';

export interface CatalogCacheEntry {
  state: DiscoveryCatalogState;
  inFlight: Promise<void> | null;
  controller: AbortController | null;
  generation: number;
  listeners: Set<(state: DiscoveryCatalogState) => void>;
}

export function createDiscoveryCatalogCache() {
  const entries = new Map<string, CatalogCacheEntry>();

  function getOrCreate(key: string, initialState: DiscoveryCatalogState): CatalogCacheEntry {
    let entry = entries.get(key);
    if (!entry) {
      entry = {
        state: initialState,
        inFlight: null,
        controller: null,
        generation: 0,
        listeners: new Set(),
      };
      entries.set(key, entry);
    }
    return entry;
  }

  function setEntryState(entry: CatalogCacheEntry, next: DiscoveryCatalogState) {
    entry.state = next;
    for (const listener of entry.listeners) {
      listener(next);
    }
  }

  function fetchWithTimeout(
    key: string,
    entry: CatalogCacheEntry,
    fetcher: (signal: AbortSignal) => Promise<DiscoveryCatalogState>,
    timeoutMs = 25000,
  ): Promise<void> {
    const generation = ++entry.generation;
    entry.controller?.abort();
    const controller = new AbortController();
    entry.controller = controller;
    let timedOut = false;
    setEntryState(entry, { status: 'loading' });

    const run = (async () => {
      const deadline = setTimeout(() => {
        timedOut = true;
        controller.abort();
        if (entry.generation === generation) {
          setEntryState(entry, { status: 'error' });
        }
      }, timeoutMs);
      try {
        const next = await fetcher(controller.signal);
        if (entry.generation === generation && !controller.signal.aborted) {
          setEntryState(entry, next);
        }
      } catch {
        if (entry.generation === generation && (!controller.signal.aborted || timedOut)) {
          setEntryState(entry, { status: 'error' });
        }
      } finally {
        clearTimeout(deadline);
        if (entry.generation === generation && entry.controller === controller) {
          entry.inFlight = null;
          entry.controller = null;
        }
      }
    })();

    entry.inFlight = run;
    return run;
  }

  return {
    getState(key: string, initialState: DiscoveryCatalogState): DiscoveryCatalogState {
      return getOrCreate(key, initialState).state;
    },
    subscribe(
      key: string,
      initialState: DiscoveryCatalogState,
      listener: (state: DiscoveryCatalogState) => void,
    ): () => void {
      const entry = getOrCreate(key, initialState);
      entry.listeners.add(listener);
      listener(entry.state);
      return () => {
        entry.listeners.delete(listener);
      };
    },
    ensureLoaded(
      key: string,
      initialState: DiscoveryCatalogState,
      fetcher: (signal: AbortSignal) => Promise<DiscoveryCatalogState>,
      timeoutMs = 25000,
    ): Promise<void> {
      const entry = getOrCreate(key, initialState);
      if (entry.state.status === 'ready') return Promise.resolve();
      if (entry.inFlight) return entry.inFlight;
      return fetchWithTimeout(key, entry, fetcher, timeoutMs);
    },
    reload(
      key: string,
      initialState: DiscoveryCatalogState,
      fetcher: (signal: AbortSignal) => Promise<DiscoveryCatalogState>,
      timeoutMs = 25000,
    ): Promise<void> {
      const entry = getOrCreate(key, initialState);
      return fetchWithTimeout(key, entry, fetcher, timeoutMs);
    },
    invalidate(key?: string) {
      if (key === undefined) {
        for (const entry of entries.values()) entry.controller?.abort();
        entries.clear();
        return;
      }
      const existing = entries.get(key);
      if (existing) {
        existing.controller?.abort();
        entries.delete(key);
      }
    },
  };
}

export const sharedDiscoveryCatalogCache = createDiscoveryCatalogCache();
