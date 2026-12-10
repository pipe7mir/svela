import { Badge, Button, Heading, Island, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getActivePromotions } from '@/features/public-data';
import { formatShortDate } from '@/lib/format';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Promociones',
  description: 'Promociones vigentes de psicología clínica.',
  path: '/promociones',
});

export default async function PromotionsPage(): Promise<ReactElement> {
  const promos = await getActivePromotions();

  return (
    <section className="mx-auto mt-10 flex max-w-6xl flex-col gap-6 px-4">
      <Heading as="h1" size="section">
        Promociones vigentes
      </Heading>
      <div className="grid gap-5 md:grid-cols-2">
        {promos.map((promo) => (
          <Island key={promo.id} size="md" tone="glass-strong" className="flex flex-col gap-3">
            <Badge tone="ocre" className="w-fit">
              Válida hasta {formatShortDate(promo.endsAt)}
            </Badge>
            <Heading as="h2" size="card">
              {promo.title}
            </Heading>
            <Text size="sm">{promo.description}</Text>
            <Button href="/agenda" className="w-fit">
              {promo.ctaLabel}
            </Button>
          </Island>
        ))}
      </div>
    </section>
  );
}
