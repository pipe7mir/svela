import type { PromotionStatus } from '@sandravela/contracts';

export interface PromotionStatusInput {
  status: PromotionStatus;
  startsAt: Date;
  endsAt: Date;
  maxUses?: number | null | undefined;
  currentUses?: number | undefined;
}

function isExhausted(promo: PromotionStatusInput): boolean {
  if (promo.maxUses === null || promo.maxUses === undefined) {
    return false;
  }
  return (promo.currentUses ?? 0) >= promo.maxUses;
}

export function computeStatus(
  promo: PromotionStatusInput,
  now: Date = new Date(),
): PromotionStatus {
  if (promo.status === 'draft') {
    return 'draft';
  }
  if (promo.startsAt.getTime() > now.getTime()) {
    return 'scheduled';
  }
  if (promo.endsAt.getTime() <= now.getTime() || isExhausted(promo)) {
    return 'expired';
  }
  if (promo.status === 'paused') {
    return 'paused';
  }
  return 'active';
}
