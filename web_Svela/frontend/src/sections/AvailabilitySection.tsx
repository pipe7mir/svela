'use client';

import Link from 'next/link';
import { useState } from 'react';

import { buildMonthGrid, MONTH_NAMES } from '@/features/booking/calendar.data';
import { CalendarGrid } from '@/features/booking/CalendarGrid';
import { CalendarHeader } from '@/features/booking/CalendarHeader';
import { TimeSlotsRow } from '@/features/booking/TimeSlotsRow';

import type { ReactElement } from 'react';

const INITIAL_YEAR = 2026;
const INITIAL_MONTH_INDEX = 11;
const INITIAL_DAY = 10;
const INITIAL_TIME = '03:00 PM';

export function AvailabilitySection(): ReactElement {
  const [year, setYear] = useState(INITIAL_YEAR);
  const [month, setMonth] = useState(INITIAL_MONTH_INDEX);
  const [selectedDay, setSelectedDay] = useState(INITIAL_DAY);
  const [selectedTime, setSelectedTime] = useState(INITIAL_TIME);

  const cells = buildMonthGrid(year, month);
  const monthLabel = `${MONTH_NAMES[month] ?? 'Diciembre'} ${String(year)}`;
  const bookingHref = `/agenda?fecha=${String(year)}-${String(month + 1)}-${String(selectedDay)}&hora=${encodeURIComponent(selectedTime)}`;

  const shiftMonth = (delta: number): void => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  return (
    <section id="agenda-disponibilidad" className="mx-auto mt-16 flex max-w-3xl flex-col gap-6 px-4">
      <div className="liquid-glass flex flex-col gap-6 rounded-[36px] p-6 md:p-8">
        <CalendarHeader
          monthLabel={monthLabel}
          onPrev={() => { shiftMonth(-1); }}
          onNext={() => { shiftMonth(1); }}
        />
        <CalendarGrid cells={cells} selectedDay={selectedDay} onSelectDay={setSelectedDay} />
        <TimeSlotsRow selectedTime={selectedTime} onSelectTime={setSelectedTime} />
      </div>
      <Link
        href={bookingHref}
        className="liquid-cta flex min-h-[54px] w-full items-center justify-center rounded-full text-base font-semibold text-white"
      >
        Reservar cita ahora
      </Link>
    </section>
  );
}
