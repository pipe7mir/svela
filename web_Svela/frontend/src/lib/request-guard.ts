const CLIENT_CACHE_TTL_MS = 15_000;
const RATE_WINDOW_MS = 10_000;
const MAX_REQUESTS_PER_WINDOW = 40;

interface CacheEntry {
  expiresAt: number;
  data: unknown;
}

const inflightGets = new Map<string, Promise<unknown>>();
const clientGetCache = new Map<string, CacheEntry>();
const requestTimestamps: number[] = [];

export function getCachedResponse(key: string): unknown {
  if (typeof window === 'undefined') {
    return null;
  }
  const hit = clientGetCache.get(key);
  if (!hit || hit.expiresAt < Date.now()) {
    clientGetCache.delete(key);
    return null;
  }
  return hit.data;
}

export function setCachedResponse(key: string, data: unknown): void {
  if (typeof window === 'undefined') {
    return;
  }
  clientGetCache.set(key, { expiresAt: Date.now() + CLIENT_CACHE_TTL_MS, data });
}

export function clearClientCache(prefix?: string): void {
  if (!prefix) {
    clientGetCache.clear();
    return;
  }
  for (const key of clientGetCache.keys()) {
    if (key.includes(prefix)) {
      clientGetCache.delete(key);
    }
  }
}

export function checkClientRateLimit(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  const now = Date.now();
  while (requestTimestamps.length > 0 && (requestTimestamps[0] ?? 0) < now - RATE_WINDOW_MS) {
    requestTimestamps.shift();
  }
  if (requestTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  requestTimestamps.push(now);
  return true;
}

export async function deduplicateGet<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  if (typeof window === 'undefined') {
    return fetcher();
  }
  const existing = inflightGets.get(key);
  if (existing) {
    return existing as Promise<T>;
  }
  const promise = fetcher().finally(() => {
    inflightGets.delete(key);
  });
  inflightGets.set(key, promise);
  return promise;
}
