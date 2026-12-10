import { Reveal } from '@/components/motion';
import { StepCard } from '@/components/patterns';
import { Heading } from '@/components/ui';

import type { ReactElement } from 'react';

const STEPS = [
  {
    stepNumber: '1',
    title: 'Elige tu servicio',
    description: 'Selecciona el acompañamiento individual, de pareja o grupal que necesitas.',
    badgeTone: 'terracota' as const,
  },
  {
    stepNumber: '2',
    title: 'Selecciona fecha y hora',
    description: 'Explora los horarios disponibles en el calendario de abajo.',
    badgeTone: 'ocre' as const,
    href: '#agenda-disponibilidad',
  },
  {
    stepNumber: '3',
    title: 'Confirma tu cita',
    description: 'Reserva en un clic y recibe tu confirmación confidencial.',
    badgeTone: 'oliva' as const,
  },
] as const;

export function StepsRow(): ReactElement {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4">
      <Reveal>
        <Heading size="section" className="mb-8">
          Cómo Empezar
        </Heading>
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <StepCard key={step.stepNumber} {...step} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
