'use client';

import { useEffect, useState } from 'react';

import { useReducedMotion } from '@/hooks';

/** Índice que avanza solo cada `ms`. Se pausa con reduced motion. */
export function useCycle(length: number, ms = 5200): [number, (i: number) => void] {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || length < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(id);
  }, [reduced, length, ms, index]);

  return [index, setIndex];
}
