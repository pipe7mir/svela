import { Sprout, UserRound, Users } from 'lucide-react';
import Link from 'next/link';

import { Heading, Text } from '@/components/ui';
import { formatCopPrice } from '@/lib/format';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface ServiceCardProps {
  service: Service;
  index: number;
}

const ACCENTS = [
  'bg-blob-terracota/35 text-terracota-cta',
  'bg-blob-oliva/40 text-oliva-text',
  'bg-blob-ocre/40 text-ocre',
] as const;

const ICONS = [UserRound, Users, Sprout] as const;

export function ServiceCard({ service, index }: ServiceCardProps): ReactElement {
  const accentClass = ACCENTS[index % ACCENTS.length] ?? ACCENTS[0];
  const Icon = ICONS[index % ICONS.length] ?? UserRound;
  const priceLabel =
    service.price.amount > 0 ? `${formatCopPrice(service.price.amount)} / sesión` : 'Consultar / sesión';

  return (
    <article className="liquid-glass island-interactive flex h-full flex-col justify-between rounded-[32px] p-7">
      <div className="flex flex-col gap-3">
        <span className={`flex h-11 w-11 items-center justify-center rounded-full ${accentClass}`}>
          <Icon size={20} strokeWidth={1.5} />
        </span>
        <Heading as="h3" size="sub">
          {service.title}
        </Heading>
        <Text size="sm" tone="muted">
          {service.summary}
        </Text>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 text-sm">
        <span className="font-medium text-ink-soft">{priceLabel}</span>
        <Link href={`/servicios/${service.slug}`} className="font-semibold text-terracota-cta hover:underline">
          Saber más
        </Link>
      </div>
    </article>
  );
}
