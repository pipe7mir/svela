import { computeStatus } from './rules/compute-status.rule';

import type { Promotion as PrismaPromotion, PromotionService } from '@prisma/client';
import type { Image, Promotion } from '@sandravela/contracts';

export type PromotionWithRelations = PrismaPromotion & {
  services?: PromotionService[];
  _count?: { uses: number };
};

function buildOptionalFields(
  entity: PromotionWithRelations,
): Pick<Promotion, 'maxUses' | 'code' | 'image'> {
  return {
    ...(entity.maxUses !== null ? { maxUses: entity.maxUses } : {}),
    ...(entity.code !== null ? { code: entity.code } : {}),
    ...(entity.image !== null ? { image: entity.image as unknown as Image } : {}),
  };
}

export function toPromotionContract(
  entity: PromotionWithRelations,
  now: Date = new Date(),
): Promotion {
  const status = computeStatus(
    {
      status: entity.status,
      startsAt: entity.startsAt,
      endsAt: entity.endsAt,
      maxUses: entity.maxUses,
      currentUses: entity._count?.uses ?? 0,
    },
    now,
  );

  return {
    id: entity.id,
    title: entity.title,
    description: entity.description,
    type: entity.type,
    value: entity.value,
    serviceIds: entity.services?.map((item) => item.serviceId) ?? [],
    startsAt: entity.startsAt,
    endsAt: entity.endsAt,
    placements: entity.placements,
    ctaLabel: entity.ctaLabel,
    ctaTarget: entity.ctaTarget,
    status,
    ...buildOptionalFields(entity),
  };
}
