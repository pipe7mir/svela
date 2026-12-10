import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/cn';
import { toIsoDate } from '@/lib/calendar';

import type { BookingState } from './useBooking';
import type { ReactElement } from 'react';

/** Único CTA del módulo: se activa cuando hay servicio, fecha y hora. */
export function BookingCta({ state }: { state: BookingState }): ReactElement {
  const ready = Boolean(state.service && state.date && state.time);
  const href = ready && state.service && state.date && state.time
    ? `/agenda?${new URLSearchParams({ servicio: state.service.label, fecha: toIsoDate(state.date), hora: state.time }).toString()}`
    : '#agenda';

  return (
    <Link
      href={href}
      aria-disabled={!ready}
      tabIndex={ready ? 0 : -1}
      onClick={(e) => { if (!ready) e.preventDefault(); }}
      className={cn(
        'liquid-transition inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 font-semibold',
        ready ? 'satin bg-terracota-cta text-white hover:-translate-y-0.5' : 'cursor-not-allowed bg-terracota-cta/25 text-white/90',
      )}
    >
      Continuar con la reserva <ArrowRight size={18} />
    </Link>
  );
}
