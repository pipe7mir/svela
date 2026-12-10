import { Heading } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getActivePromotions, getPublicPlans } from '@/features/public-data';
import { PlansGrid } from '@/sections';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Planes y tarifas',
  description: 'Planes y paquetes de sesiones psicológicas.',
  path: '/planes',
});

export default async function PlansPage(): Promise<ReactElement> {
  const [plans, promos] = await Promise.all([getPublicPlans(), getActivePromotions('plans')]);

  return (
    <div className="mx-auto mt-10 max-w-6xl px-4">
      <Heading as="h1" size="section">
        Planes terapéuticos
      </Heading>
      <PlansGrid plans={plans} promo={promos[0]} />
    </div>
  );
}
