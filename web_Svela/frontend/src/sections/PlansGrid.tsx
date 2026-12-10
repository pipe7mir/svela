import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { PlanCard } from '@/components/patterns';
import type { PlanTone } from '@/components/patterns/PlanCard';
import { Heading, Text } from '@/components/ui';

import type { Plan, Promotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface PlansGridProps {
  plans: Plan[];
  promo?: Promotion | undefined;
}

const TONES: readonly PlanTone[] = ['terracota', 'ocre', 'oliva'];

export function PlansGrid({ plans, promo }: PlansGridProps): ReactElement {
  return (
    <section id="planes" className="mx-auto mt-28 max-w-6xl scroll-mt-28 px-4">
      <Reveal>
        <div className="mb-8 flex flex-col gap-2">
          <Heading size="section">Elige cómo empezar</Heading>
          <Text tone="muted">Sin compromisos largos: puedes empezar con una sola conversación.</Text>
        </div>
        <Stagger className="grid items-stretch gap-6 pt-4 md:grid-cols-3">
          {plans.slice(0, 3).map((plan, i) => (
            <StaggerItem key={plan.id} className="h-full">
              <PlanCard plan={plan} tone={TONES[i % 3] ?? 'terracota'} promo={promo} />
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </section>
  );
}
