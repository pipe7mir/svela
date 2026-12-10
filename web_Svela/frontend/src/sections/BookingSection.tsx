import { Reveal } from '@/components/motion';
import { Heading, Text } from '@/components/ui';
import { BookingFlow } from '@/features/booking/BookingFlow';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface BookingSectionProps {
  services: Service[];
}

/** "Cómo empezar": servicios, calendario y reserva en un solo flujo. */
export function BookingSection({ services }: BookingSectionProps): ReactElement {
  return (
    <section id="agenda" className="mx-auto mt-24 max-w-6xl scroll-mt-28 px-4">
      <Reveal className="flex flex-col gap-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-widest text-oliva-dark">Cómo empezar</span>
          <Heading size="section">Agenda tu primera cita en tres pasos</Heading>
          <Text tone="muted">Elige el servicio, el día y la hora. Todo desde aquí, sin perder el hilo.</Text>
        </div>
        <BookingFlow services={services} />
      </Reveal>
    </section>
  );
}
