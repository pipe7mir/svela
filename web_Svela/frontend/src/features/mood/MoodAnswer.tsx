'use client';

import { AnimatePresence, motion } from 'motion/react';

import { Isotipo } from '@/components/brand';
import { Button } from '@/components/ui';
import { buildWhatsappUrl } from '@/lib/whatsapp';

import { moodIcon } from './moodIcons';

import type { Mood } from '@/config';
import type { ReactElement } from 'react';

export interface MoodAnswerProps {
  mood: Mood | null;
  serviceHref: string;
  whatsapp: string;
}

function EmptyState(): ReactElement {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
      <Isotipo size={56} />
      <p className="max-w-xs font-serif text-2xl text-ink">Elige la opción que más se parezca a lo que sientes.</p>
      <p className="text-sm text-muted">No hay respuestas incorrectas.</p>
    </div>
  );
}

export function MoodAnswer({ mood, serviceHref, whatsapp }: MoodAnswerProps): ReactElement {
  const Icon = mood ? moodIcon(mood.id) : null;
  return (
    <div aria-live="polite" className="card-base card-terracota h-full min-h-[340px] rounded-[30px] p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={mood?.id ?? 'empty'}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="flex h-full flex-col gap-5"
        >
          {mood && Icon ? (
            <>
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-terracota-cta">
                <Icon size={18} strokeWidth={1.5} /> {mood.label}
              </span>
              <p className="font-serif text-2xl leading-snug text-ink md:text-[28px]">{mood.message}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button href={buildWhatsappUrl(whatsapp, mood.whatsappText)} external>
                  Escríbeme por WhatsApp
                </Button>
                <Button href={serviceHref} variant="glass">
                  Cómo te puedo acompañar
                </Button>
              </div>
            </>
          ) : (
            <EmptyState />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
