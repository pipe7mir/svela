'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { getApiUrl } from '@/lib/api-client';

const PATH_COOLDOWN_MS = 60_000;
const GLOBAL_COOLDOWN_MS = 3_000;
let lastBeaconAt = 0;

function shouldTrackPath(pathname: string): boolean {
  const now = Date.now();
  if (now - lastBeaconAt < GLOBAL_COOLDOWN_MS) {
    return false;
  }
  try {
    const key = `sv_visit:${pathname}`;
    const prev = Number(sessionStorage.getItem(key) ?? '0');
    if (now - prev < PATH_COOLDOWN_MS) {
      return false;
    }
    sessionStorage.setItem(key, String(now));
    lastBeaconAt = now;
    return true;
  } catch {
    return true;
  }
}

export function VisitTracker(): null {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || !shouldTrackPath(pathname)) {
      return;
    }
    void fetch(`${getApiUrl()}/public/analytics/visit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => undefined);
  }, [pathname]);

  return null;
}
