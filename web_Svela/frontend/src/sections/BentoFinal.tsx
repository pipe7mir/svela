import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { FaqItem } from '@/components/patterns';
import { Heading, Island, Text } from '@/components/ui';

import type { Faq, Testimonial } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface BentoFinalProps {
  testimonials: Testimonial[];
  faqs: Faq[];
}

export function BentoFinal({ testimonials, faqs }: BentoFinalProps): ReactElement {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-4">
      <Reveal className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Heading size="section">Lo que suelen preguntarme antes de empezar</Heading>
          <Stagger className="grid gap-3 md:grid-cols-2">
            {faqs.slice(0, 8).map((faq) => (
              <StaggerItem key={faq.id}>
                <FaqItem faq={faq} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="flex flex-col gap-4">
          <Heading size="card">Quienes ya dieron el paso</Heading>
          <Stagger className="grid gap-4 md:grid-cols-2">
            {testimonials.slice(0, 4).map((item) => (
              <StaggerItem key={item.id}>
              <Island size="sm" tone="soft" className="flex flex-col gap-2">
                <Text className="font-serif text-xl italic" tone="ink">
                  “{item.content}”
                </Text>
                <span className="text-xs font-semibold text-muted">{item.authorName}</span>
              </Island>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Reveal>
    </section>
  );
}
