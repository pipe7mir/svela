'use client';

import { useEffect, useState } from 'react';

import { MOTION_DURATION } from '@/config';

import { useReducedMotion } from './useReducedMotion';
import { useSessionFlag } from './useSessionFlag';

const CURTAIN_SESSION_KEY = 'sv_curtain_seen';

export function useCurtainState(enabled: boolean): { visible: boolean; opening: boolean } {
  const reduced = useReducedMotion();
  const [seen, markSeen] = useSessionFlag(CURTAIN_SESSION_KEY);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!enabled || seen || reduced) {
      return;
    }
    const openTimer = window.setTimeout(() => {
      setOpening(true);
    }, MOTION_DURATION.curtainHoldMs);
    const doneTimer = window.setTimeout(
      () => {
        markSeen();
      },
      MOTION_DURATION.curtainHoldMs + MOTION_DURATION.curtainOpen * 1000,
    );
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [enabled, seen, reduced, markSeen]);

  return { visible: enabled && !seen && !reduced, opening };
}
