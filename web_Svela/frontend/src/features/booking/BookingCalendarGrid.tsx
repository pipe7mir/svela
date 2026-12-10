'use client';

import { AnimatePresence, motion } from 'motion/react';

import { isAvailable, monthMatrix, sameDay, WEEKDAY_LABELS, weekDays } from '@/lib/calendar';

import { DayButton } from './DayButton';

import type { BookingState } from './useBooking';
import type { ReactElement } from 'react';

export interface BookingCalendarGridProps {
  state: BookingState;
  today: Date;
  onSelect: (date: Date) => void;
}

/** Semana en una fila limpia, o el mes completo, con transición suave entre ambas vistas. */
export function BookingCalendarGrid({ state, today, onSelect }: BookingCalendarGridProps): ReactElement {
  const isMonth = state.view === 'month';
  const days = isMonth ? monthMatrix(state.anchor) : weekDays(state.anchor);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={`${state.view}-${state.anchor.toDateString()}`}
        initial={{ opacity: 0, height: isMonth ? 120 : 'auto' }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
        className="overflow-hidden"
      >
        {isMonth ? (
          <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-muted">
            {WEEKDAY_LABELS.map((d) => <span key={d}>{d}</span>)}
          </div>
        ) : null}
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, i) => (
            <DayButton
              key={date.toISOString()}
              date={date}
              label={isMonth ? undefined : WEEKDAY_LABELS[i]}
              available={isAvailable(date, today)}
              selected={sameDay(date, state.date)}
              muted={isMonth && date.getMonth() !== state.anchor.getMonth()}
              onSelect={onSelect}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
