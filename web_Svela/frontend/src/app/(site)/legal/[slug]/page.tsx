import { notFound } from 'next/navigation';

import { Heading, Island, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

const LEGAL_DOCS: Record<string, { title: string; body: string }> = {
  privacidad: {
    title: 'Política de privacidad (Ley 1581 de 2012)',
    body: '[POLÍTICA DE TRATAMIENTO DE DATOS PERSONALES]',
  },
  terminos: {
    title: 'Términos de uso',
    body: '[TÉRMINOS Y CONDICIONES DEL SITIO]',
  },
  consentimiento: {
    title: 'Consentimiento informado',
    body: '[INFORMACIÓN DE CONSENTIMIENTO CLÍNICO]',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  return buildPageMetadata({
    title: doc?.title ?? 'Documento legal',
    description: 'Información legal de sandravela.co.',
    path: `/legal/${slug}`,
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) {
    notFound();
  }

  return (
    <section className="mx-auto mt-10 max-w-3xl px-4">
      <Island size="lg" tone="glass-strong" className="flex flex-col gap-4">
        <Heading as="h1" size="section">
          {doc.title}
        </Heading>
        <Text>{doc.body}</Text>
      </Island>
    </section>
  );
}
