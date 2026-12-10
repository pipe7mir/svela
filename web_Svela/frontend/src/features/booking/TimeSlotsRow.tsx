'use client';

import { cn } from '@/lib/cn';

import { TIME_SLOTS } from './calendar.data';

import type { ReactElement } from 'react';

export interface TimeSlotsRowProps {
  selectedTime: string;
  onSelectTime: (slot: string) => void;
}

export function TimeSlotsRow({ selectedTime, onSelectTime }: TimeSlotsRowProps): ReactElement {
  return (
    <div className="flex flex-col gap-3 border-t border-ink/10 pt-5">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
        Horas disponibles
      </span>
      <div className="flex flex-wrap gap-2.5">
        {TIME_SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => { onSelectTime(slot); }}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-medium transition-all',
              selectedTime === slot
                ? 'bg-terracota-cta text-white shadow-sm'
                : 'liquid-glass text-ink hover:bg-white/80',
            )}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
