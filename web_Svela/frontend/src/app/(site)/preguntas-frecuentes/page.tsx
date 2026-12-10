import { FaqItem } from '@/components/patterns';
import { JsonLd } from '@/components/seo/JsonLd';
import { Heading } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getPublicFaqs } from '@/features/public-data';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Preguntas frecuentes',
  description: 'Respuestas a dudas comunes sobre psicoterapia.',
  path: '/preguntas-frecuentes',
});

export default async function FaqsPage(): Promise<ReactElement> {
  const faqs = await getPublicFaqs();

  return (
    <section className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 px-4">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
      <Heading as="h1" size="section">
        Preguntas frecuentes
      </Heading>
      {faqs.map((faq) => (
        <FaqItem key={faq.id} faq={faq} />
      ))}
    </section>
  );
}
