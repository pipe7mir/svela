'use client';

import { useEffect, useState } from 'react';

export function useSessionFlag(key: string): [boolean, () => void] {
  const [seen, setSeen] = useState<boolean>(true);

  useEffect(() => {
    const stored = window.sessionStorage.getItem(key);
    setSeen(stored === '1');
  }, [key]);

  const markSeen = (): void => {
    window.sessionStorage.setItem(key, '1');
    setSeen(true);
  };

  return [seen, markSeen];
}
