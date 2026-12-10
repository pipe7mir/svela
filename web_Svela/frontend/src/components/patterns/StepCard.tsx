import Link from 'next/link';

import { Heading, Text } from '@/components/ui';

import type { ReactElement } from 'react';

export interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  badgeTone: 'terracota' | 'ocre' | 'oliva';
  href?: string;
}

const CIRCLE_TONES = {
  terracota: 'bg-terracota-cta text-white',
  ocre: 'bg-ocre text-ink',
  oliva: 'bg-oliva text-white',
} as const;

export function StepCard({
  stepNumber,
  title,
  description,
  badgeTone,
  href,
}: StepCardProps): ReactElement {
  const circleClass = CIRCLE_TONES[badgeTone];

  return (
    <div className="liquid-glass flex flex-col gap-3 rounded-[30px] p-6">
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${circleClass}`}>
          {stepNumber}
        </span>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/15 md:block" />
      </div>
      <Heading as="h3" size="sub">
        {href ? <Link href={href} className="hover:underline">{title}</Link> : title}
      </Heading>
      <Text size="sm" tone="muted">
        {description}
      </Text>
    </div>
  );
}
