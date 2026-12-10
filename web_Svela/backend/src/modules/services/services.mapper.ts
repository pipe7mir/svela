import { CURRENCY_COP } from '@sandravela/contracts';

import type { Service as PrismaServiceModel } from '@prisma/client';
import type { Image, Seo, Service } from '@sandravela/contracts';

export function toServiceContract(entity: PrismaServiceModel): Service {
  return {
    id: entity.id,
    title: entity.title,
    slug: entity.slug,
    summary: entity.summary,
    description: entity.description,
    durationMinutes: entity.durationMinutes,
    price: { amount: entity.priceAmount, currency: CURRENCY_COP },
    modality: entity.modality,
    ...(entity.image !== null ? { image: entity.image as unknown as Image } : {}),
    seo: entity.seo as unknown as Seo,
    isActive: entity.isActive,
    order: entity.order,
  };
}
