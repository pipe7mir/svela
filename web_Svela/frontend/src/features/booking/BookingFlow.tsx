'use client';

import { formatCopPrice } from '@/lib/format';

import { BookingProgress } from './BookingProgress';
import { BookingSteps } from './BookingSteps';
import { CalendarPanel } from './CalendarPanel';
import { useBooking } from './useBooking';

import type { BookingService } from '@/config';
import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface BookingFlowProps {
  services: Service[];
}

function infoFor(selected: BookingService | null, services: Service[]): string | null {
  if (!selected) return null;
  const match = services.find((s) => s.slug.includes(selected.keyword));
  const duration = match ? `${String(match.durationMinutes)} min` : selected.fallbackDuration;
  const price = match ? formatCopPrice(match.price.amount) : '[PRECIO]';
  return `${price} · sesión de ${duration}`;
}

/** Flujo unificado: elegir servicio, fecha y hora, y confirmar, sin salir de la página. */
export function BookingFlow({ services }: BookingFlowProps): ReactElement {
  const booking = useBooking();

  return (
    <div className="flex flex-col gap-5">
      <BookingProgress step={booking.step} />
      <BookingSteps booking={booking} serviceInfo={infoFor(booking.state.service, services)} />
      <CalendarPanel booking={booking} />
    </div>
  );
}
