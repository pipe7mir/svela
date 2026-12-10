import { Reveal } from '@/components/motion';
import { Heading, Text } from '@/components/ui';
import { MoodCheck } from '@/features/mood/MoodCheck';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface IdentifySectionProps {
  services: Service[];
  whatsapp: string;
}

export function IdentifySection({ services, whatsapp }: IdentifySectionProps): ReactElement {
  return (
    <section id="como-te-sientes" className="mx-auto mt-20 max-w-6xl scroll-mt-28 px-4">
      <Reveal className="flex flex-col gap-8 card-base card-neutral rounded-[40px] p-6 md:p-12">
        <div className="flex max-w-2xl flex-col gap-3">
          <Heading size="section">¿Cómo te sientes hoy?</Heading>
          <Text tone="muted">
            Toca la opción que más se parezca a lo que estás viviendo. Te cuento cómo podemos
            trabajarlo.
          </Text>
        </div>
        <MoodCheck services={services} whatsapp={whatsapp} />
      </Reveal>
    </section>
  );
}
