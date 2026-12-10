import { notFound } from 'next/navigation';

import { Button, Heading, Island, Pill, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getPublicServiceBySlug } from '@/features/public-data';
import { formatCopPrice } from '@/lib/format';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  return buildPageMetadata({
    title: service?.seo.title ?? 'Servicio',
    description: service?.seo.description ?? 'Servicio de psicología clínica.',
    path: `/servicios/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <section className="mx-auto mt-10 max-w-4xl px-4">
      <Island size="lg" tone="glass-strong" className="flex flex-col gap-5">
        <Pill tone="oliva" className="w-fit">
          {service.durationMinutes} min · {formatCopPrice(service.price.amount)}
        </Pill>
        <Heading as="h1" size="section">
          {service.title}
        </Heading>
        <Text>{service.description}</Text>
        <Button href="/agenda" className="w-fit">
          Agendar este servicio
        </Button>
      </Island>
    </section>
  );
}
