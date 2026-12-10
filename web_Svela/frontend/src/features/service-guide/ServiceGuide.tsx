'use client';

import { AnimatePresence, motion } from 'motion/react';

import { GuideStepContent } from './GuideStepContent';
import { GuideStepper } from './GuideStepper';
import { GuideSummary } from './GuideSummary';
import { GUIDE_STEPS } from './guide.config';
import { useServiceGuide } from './useServiceGuide';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface ServiceGuideProps {
  services: Service[];
  city: string;
  whatsapp: string;
}

/** Guía en tres pasos: qué te trae, cómo prefieres y cuándo. Termina en un mensaje listo para enviar. */
export function ServiceGuide({ services, city, whatsapp }: ServiceGuideProps): ReactElement {
  const guide = useServiceGuide();
  const { state } = guide;
  const finished = state.step >= GUIDE_STEPS.length;

  return (
    <div className="flex flex-col gap-8">
      <GuideStepper step={state.step} onGoTo={guide.goTo} />
      <AnimatePresence mode="wait">
        <motion.div
          key={state.step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {finished ? (
            <GuideSummary state={state} whatsapp={whatsapp} onGoTo={guide.goTo} onRestart={guide.restart} />
          ) : (
            <GuideStepContent
              state={state}
              services={services}
              city={city}
              onService={guide.pickService}
              onModality={guide.pickModality}
              onTime={guide.pickTime}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
