'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { monthLabel } from '@/lib/calendar';

import { BookingCta } from './BookingCta';
import { BookingCalendarGrid } from './BookingCalendarGrid';
import { TimeSlots } from './TimeSlots';
import { ViewToggle } from './ViewToggle';

import type { BookingApi } from './useBooking';
import type { ReactElement } from 'react';

const NAV_BTN = 'liquid-transition flex h-10 w-10 items-center justify-center rounded-full bg-white/60 hover:bg-white';

/** Contenedor Liquid Glass del calendario, con el único CTA del módulo. */
export function CalendarPanel({ booking }: { booking: BookingApi }): ReactElement {
  const { state, today } = booking;

  return (
    <div className="card-base card-neutral flex flex-col gap-6 rounded-[36px] p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Anterior" onClick={() => booking.shift(-1)} className={NAV_BTN}><ChevronLeft size={18} /></button>
          <p className="min-w-[150px] text-center font-serif text-xl text-ink">{monthLabel(state.anchor)}</p>
          <button type="button" aria-label="Siguiente" onClick={() => booking.shift(1)} className={NAV_BTN}><ChevronRight size={18} /></button>
        </div>
        <ViewToggle view={state.view} onChange={booking.setView} />
      </div>
      <BookingCalendarGrid state={state} today={today} onSelect={booking.selectDate} />
      {state.date ? <TimeSlots date={state.date} selected={state.time} onSelect={booking.selectTime} /> : null}
      <div className="flex justify-end border-t border-ink/5 pt-5">
        <BookingCta state={state} />
      </div>
    </div>
  );
}
