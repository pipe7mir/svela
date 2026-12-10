'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Heading } from '@/components/ui';

import type { ReactElement } from 'react';

export interface CalendarHeaderProps {
  monthLabel: string;
  onPrev: () => void;
  onNext: () => void;
}

export function CalendarHeader({ monthLabel, onPrev, onNext }: CalendarHeaderProps): ReactElement {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Heading as="h2" size="card">
          Fechas disponibles
        </Heading>
        <p className="text-sm font-medium text-ink-soft">{monthLabel}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Mes anterior"
          onClick={onPrev}
          className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-ink"
        >
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="Mes siguiente"
          onClick={onNext}
          className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-ink"
        >
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
