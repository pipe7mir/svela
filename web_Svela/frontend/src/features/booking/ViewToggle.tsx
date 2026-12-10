import { cn } from '@/lib/cn';

import type { CalendarView } from './useBooking';
import type { ReactElement } from 'react';

export interface ViewToggleProps {
  view: CalendarView;
  onChange: (view: CalendarView) => void;
}

/** Interruptor Semana / Mes completo. */
export function ViewToggle({ view, onChange }: ViewToggleProps): ReactElement {
  const isMonth = view === 'month';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isMonth}
      aria-label="Ver mes completo"
      onClick={() => onChange(isMonth ? 'week' : 'month')}
      className="relative flex items-center rounded-full bg-white/60 p-1 text-sm"
    >
      <span className={cn('liquid-transition absolute top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-white shadow', isMonth ? 'left-1/2' : 'left-1')} />
      <span className={cn('relative z-10 px-4 py-1.5', !isMonth && 'font-semibold text-ink')}>Semana</span>
      <span className={cn('relative z-10 px-4 py-1.5', isMonth && 'font-semibold text-ink')}>Mes completo</span>
    </button>
  );
}
