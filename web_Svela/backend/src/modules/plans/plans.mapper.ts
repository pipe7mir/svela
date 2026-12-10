import { CURRENCY_COP } from '@sandravela/contracts';

import type { Plan as PrismaPlan } from '@prisma/client';
import type { Plan } from '@sandravela/contracts';

export function toPlanContract(entity: PrismaPlan): Plan {
  return {
    id: entity.id,
    name: entity.name,
    slug: entity.slug,
    description: entity.description,
    sessionsCount: entity.sessionsCount,
    price: { amount: entity.priceAmount, currency: CURRENCY_COP },
    features: entity.features,
    serviceIds: entity.serviceIds,
    isFeatured: entity.isFeatured,
    isActive: entity.isActive,
    order: entity.order,
  };
}
