'use client';

import { ArrowDown } from 'lucide-react';

import { longDate } from '@/lib/calendar';

import { ServicePills } from './ServicePills';
import { BookingStepCard } from './StepCard';

import type { BookingApi } from './useBooking';
import type { ReactElement } from 'react';

export interface BookingStepsProps {
  booking: BookingApi;
  serviceInfo: string | null;
}

const stateFor = (index: number, step: number): 'active' | 'done' | 'locked' =>
  index < step ? 'done' : index === step ? 'active' : 'locked';

/** Los tres pasos en tarjetas equilibradas (3 columnas en escritorio, 1 en móvil). */
export function BookingSteps({ booking, serviceInfo }: BookingStepsProps): ReactElement {
  const { state, step } = booking;
  const when = state.date && state.time ? `${longDate(state.date)} · ${state.time}` : null;

  return (
    <div className="grid auto-rows-fr gap-5 pt-2 md:grid-cols-3">
      <BookingStepCard index={1} title="Elige tu servicio" tone="terracota" state={stateFor(0, step)}>
        <ServicePills selected={state.service} info={serviceInfo} onSelect={booking.selectService} />
      </BookingStepCard>
      <BookingStepCard index={2} title="Selecciona fecha y hora" tone="ocre" state={stateFor(1, step)}>
        {when ? (
          <p className="font-serif text-lg text-ink first-letter:uppercase">{when}</p>
        ) : (
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" />
            Elige un día disponible en el calendario de abajo.
          </p>
        )}
      </BookingStepCard>
      <BookingStepCard index={3} title="Confirma tu cita" tone="oliva" state={stateFor(2, step)}>
        {state.service && when ? (
          <div className="flex flex-col gap-1 text-sm text-ink">
            <span className="font-semibold">{state.service.label}</span>
            <span className="first-letter:uppercase">{when}</span>
            <span className="text-ink-soft">Continúa para dejar tus datos. Te confirmo yo misma.</span>
          </div>
        ) : (
          <p className="text-sm text-ink-soft">Aquí verás el resumen de tu cita antes de confirmarla.</p>
        )}
      </BookingStepCard>
    </div>
  );
}
