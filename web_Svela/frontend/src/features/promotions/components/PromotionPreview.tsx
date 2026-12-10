import { Badge, Button, Heading, Island, Text } from '@/components/ui';

import type { ReactElement } from 'react';

export interface PromotionPreviewProps {
  title: string;
  description: string;
  ctaLabel: string;
}

export function PromotionPreview({
  title,
  description,
  ctaLabel,
}: PromotionPreviewProps): ReactElement {
  return (
    <div className="flex flex-col gap-4">
      <div className="glass inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs">
        <Badge tone="ocre">Promo</Badge>
        <span className="font-medium">{title || 'Título de promoción'}</span>
        <span className="text-terracota-cta underline">{ctaLabel || 'Ver'}</span>
      </div>
      <Island size="md" tone="glass-strong" className="flex flex-col gap-3">
        <Badge tone="ocre" className="w-fit">
          Vista previa tarjeta
        </Badge>
        <Heading as="h3" size="sub">
          {title || 'Título de promoción'}
        </Heading>
        <Text size="sm">{description || 'Descripción breve de la promoción.'}</Text>
        <Button className="w-fit">{ctaLabel || 'Agendar'}</Button>
      </Island>
    </div>
  );
}
