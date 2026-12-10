'use client';

import { motion } from 'motion/react';

import { BOOKING_SLOTS } from '@/config';
import { cn } from '@/lib/cn';
import { longDate } from '@/lib/calendar';

import type { ReactElement } from 'react';

export interface TimeSlotsProps {
  date: Date;
  selected: string | null;
  onSelect: (time: string) => void;
}

/** Franjas horarias en cápsulas, visibles al elegir un día. */
export function TimeSlots({ date, selected, onSelect }: TimeSlotsProps): ReactElement {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
      <p className="text-sm text-ink-soft">
        Horarios para el <span className="font-semibold text-ink">{longDate(date)}</span>
      </p>
      <div role="radiogroup" aria-label="Hora" className="flex flex-wrap gap-2">
        {BOOKING_SLOTS.map((slot, i) => (
          <motion.button
            key={slot}
            type="button"
            role="radio"
            aria-checked={selected === slot}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(slot)}
            className={cn(
              'liquid-transition rounded-full border px-5 py-2.5 text-sm font-medium',
              selected === slot ? 'satin border-terracota-cta bg-terracota-cta text-white' : 'border-oliva/30 bg-white/70 text-ink hover:border-oliva',
            )}
          >
            {slot}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
