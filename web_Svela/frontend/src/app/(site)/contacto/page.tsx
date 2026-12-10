import { CrisisNote } from '@/components/patterns';
import { Heading, Island, Text } from '@/components/ui';
import { buildPageMetadata, SITE_CONFIG } from '@/config';
import { LeadForm } from '@/features/leads/forms/LeadForm';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contacto',
  description: 'Escríbeme con confianza. Te respondo en menos de 24 horas hábiles.',
  path: '/contacto',
});

export default function ContactPage(): ReactElement {
  return (
    <section className="mx-auto mt-10 max-w-3xl px-4">
      <Island size="lg" tone="glass-strong" className="flex flex-col gap-5">
        <Heading as="h1" size="section">
          Escríbeme con confianza
        </Heading>
        <Text>{SITE_CONFIG.afterContactNotice}</Text>
        <LeadForm source="contacto" />
        <CrisisNote />
      </Island>
    </section>
  );
}
