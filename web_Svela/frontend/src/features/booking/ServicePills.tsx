'use client';

import { AnimatePresence, motion } from 'motion/react';

import { BOOKING_SERVICES } from '@/config';
import { cn } from '@/lib/cn';

import type { BookingService } from '@/config';
import type { ReactElement } from 'react';

export interface ServicePillsProps {
  selected: BookingService | null;
  info: string | null;
  onSelect: (id: string) => void;
}

/** Pastillas de servicio. Al elegir, muestra tarifa y duración sin recargar. */
export function ServicePills({ selected, info, onSelect }: ServicePillsProps): ReactElement {
  return (
    <div className="flex flex-col gap-3">
      <div role="radiogroup" aria-label="Servicio" className="flex flex-wrap gap-2">
        {BOOKING_SERVICES.map((service) => {
          const active = selected?.id === service.id;
          return (
            <button
              key={service.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(service.id)}
              className={cn(
                'liquid-transition rounded-full border px-4 py-2 text-sm font-medium',
                active ? 'satin border-terracota-cta bg-terracota-cta text-white' : 'border-white/70 bg-white/60 text-ink hover:bg-white',
              )}
            >
              {service.label}
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {info ? (
          <motion.p key={info} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-ink-soft">
            {info}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
