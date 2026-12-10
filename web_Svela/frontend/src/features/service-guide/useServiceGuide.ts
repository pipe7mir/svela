'use client';

import { useState } from 'react';

import type { GuideOption } from './guide.config';
import type { Service } from '@sandravela/contracts';

export interface GuideState {
  step: number;
  service: Service | null;
  modality: GuideOption | null;
  time: GuideOption | null;
}

const INITIAL: GuideState = { step: 0, service: null, modality: null, time: null };
const ADVANCE_DELAY_MS = 320;

export function useServiceGuide(): {
  state: GuideState;
  pickService: (s: Service) => void;
  pickModality: (o: GuideOption) => void;
  pickTime: (o: GuideOption) => void;
  goTo: (step: number) => void;
  restart: () => void;
} {
  const [state, setState] = useState<GuideState>(INITIAL);
  const next = (patch: Partial<GuideState>): void => {
    setState((prev) => ({ ...prev, ...patch }));
    setTimeout(() => setState((prev) => ({ ...prev, step: prev.step + 1 })), ADVANCE_DELAY_MS);
  };

  return {
    state,
    pickService: (service) => next({ service }),
    pickModality: (modality) => next({ modality }),
    pickTime: (time) => next({ time }),
    goTo: (step) => setState((prev) => ({ ...prev, step })),
    restart: () => setState(INITIAL),
  };
}
