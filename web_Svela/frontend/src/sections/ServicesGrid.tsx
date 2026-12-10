import { Reveal } from '@/components/motion';
import { ServiceCard } from '@/components/patterns';
import { Heading, Text } from '@/components/ui';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface ServicesGridProps {
  services: Service[];
  city?: string;
  whatsapp?: string;
}

const DEFAULT_CARDS: Service[] = [
  {
    id: 'srv-individual',
    title: 'Terapia Individual',
    slug: 'psicoterapia-individual-prueba',
    summary: 'Un espacio de autoconocimiento y sanación personalizado.',
    description: '',
    durationMinutes: 50,
    price: { amount: 0, currency: 'COP' },
    modality: 'hybrid',
    seo: { title: 'Terapia Individual', description: '', noIndex: false },
    isActive: true,
    order: 1,
  },
  {
    id: 'srv-pareja',
    title: 'Terapia de Pareja',
    slug: 'terapia-de-pareja-prueba',
    summary: 'Fortalece la comunicación y resuelve conflictos juntos.',
    description: '',
    durationMinutes: 60,
    price: { amount: 0, currency: 'COP' },
    modality: 'hybrid',
    seo: { title: 'Terapia de Pareja', description: '', noIndex: false },
    isActive: true,
    order: 2,
  },
  {
    id: 'srv-talleres',
    title: 'Talleres y Grupos',
    slug: 'evaluacion-psicologica-prueba',
    summary: 'Encuentros de crecimiento y apoyo emocional.',
    description: '',
    durationMinutes: 60,
    price: { amount: 0, currency: 'COP' },
    modality: 'online',
    seo: { title: 'Talleres y Grupos', description: '', noIndex: false },
    isActive: true,
    order: 3,
  },
];

export function ServicesGrid({ services, city, whatsapp }: ServicesGridProps): ReactElement {
  const displayServices = services.length >= 3 ? services.slice(0, 3) : DEFAULT_CARDS;

  return (
    <section
      id="servicios"
      data-city={city}
      data-whatsapp={whatsapp}
      className="mx-auto mt-20 max-w-6xl px-4"
    >
      <Reveal>
        <div className="mb-10 flex flex-col gap-3">
          <Heading size="section">Nuestros Servicios</Heading>
          <Text tone="muted" className="max-w-xl">
            Acompañamiento clínico cercano y profesional, pensado para tu momento actual.
          </Text>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {displayServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
