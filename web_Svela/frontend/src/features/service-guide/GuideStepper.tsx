'use client';

import { motion } from 'motion/react';

import { GUIDE_STEPS } from './guide.config';
import { StepPill } from './StepPill';

import type { ReactElement } from 'react';

export interface GuideStepperProps {
  step: number;
  onGoTo: (step: number) => void;
}

/** Barra de progreso con los tres pasos. Los pasos ya hechos se pueden tocar para volver. */
export function GuideStepper({ step, onGoTo }: GuideStepperProps): ReactElement {
  const progress = Math.min(step, GUIDE_STEPS.length) / GUIDE_STEPS.length;

  return (
    <div className="flex flex-col gap-4">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-terracota via-ocre to-oliva"
          animate={{ width: `${String(Math.max(progress, 0.06) * 100)}%` }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
      <ol className="flex flex-wrap gap-2">
        {GUIDE_STEPS.map((label, i) => (
          <li key={label}>
            <StepPill index={i} label={label} current={step} onGoTo={onGoTo} />
          </li>
        ))}
      </ol>
    </div>
  );
}
