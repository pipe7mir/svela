'use client';

import { useEffect, useState } from 'react';

import { BOOKING_SERVICES } from '@/config';
import { addDays, firstAvailable, startOfDay } from '@/lib/calendar';

import type { BookingService } from '@/config';

export type CalendarView = 'week' | 'month';

export interface BookingState {
  service: BookingService | null;
  date: Date | null;
  time: string | null;
  view: CalendarView;
  anchor: Date;
}

export interface BookingApi {
  state: BookingState;
  today: Date;
  step: number;
  selectService: (id: string) => void;
  selectDate: (date: Date) => void;
  selectTime: (time: string) => void;
  setView: (view: CalendarView) => void;
  shift: (dir: 1 | -1) => void;
}

const findService = (id: string | null): BookingService | null =>
  BOOKING_SERVICES.find((s) => s.id === id) ?? null;

export function useBooking(): BookingApi {
  const [today] = useState(() => startOfDay(new Date()));
  const [state, setState] = useState<BookingState>({
    service: null, date: null, time: null, view: 'week', anchor: firstAvailable(today),
  });

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('servicio');
    if (id) setState((s) => ({ ...s, service: findService(id) }));
  }, []);

  const step = state.service ? (state.date && state.time ? 2 : 1) : 0;
  const shift = (dir: 1 | -1): void =>
    setState((s) => {
      const days = s.view === 'week' ? 7 * dir : 0;
      const anchor = s.view === 'week' ? addDays(s.anchor, days)
        : new Date(s.anchor.getFullYear(), s.anchor.getMonth() + dir, 1);
      return { ...s, anchor };
    });

  return {
    state, today, step, shift,
    selectService: (id) => setState((s) => ({ ...s, service: findService(id) })),
    selectDate: (date) => setState((s) => ({ ...s, date, time: null })),
    selectTime: (time) => setState((s) => ({ ...s, time })),
    setView: (view) => setState((s) => ({ ...s, view, anchor: s.date ?? s.anchor })),
  };
}
