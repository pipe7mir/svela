import { CalendarCheck2 } from 'lucide-react';

import { Heading, Island, Pill, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { LeadForm } from '@/features/leads/forms/LeadForm';
import { getPublicSettings } from '@/features/public-data';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Agenda tu cita',
  description: 'Reserva tu valoración psicológica presencial u online.',
  path: '/agenda',
});

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ fecha?: string; hora?: string }>;
}): Promise<ReactElement> {
  const [settings, query] = await Promise.all([getPublicSettings(), searchParams]);
  const slotLabel = query.fecha && query.hora ? `${query.fecha} · ${query.hora}` : undefined;

  return (
    <section className="mx-auto mt-10 max-w-3xl px-4">
      <Island size="lg" tone="glass-strong" className="flex flex-col gap-5 rounded-[36px]">
        <Heading as="h1" size="section">Agenda tu valoración</Heading>
        <Text tone="muted">Horarios de atención: {settings.schedule}</Text>
        {slotLabel ? (
          <Pill tone="oliva" className="w-fit">
            <CalendarCheck2 size={14} strokeWidth={1.5} />
            Horario elegido: {slotLabel}
          </Pill>
        ) : null}
        <LeadForm source="agenda" slotLabel={slotLabel} />
      </Island>
    </section>
  );
}
