import { computeStatus } from './compute-status.rule';

import type { PromotionStatusInput } from './compute-status.rule';
import type { PromotionPlacement } from '@sandravela/contracts';

export interface PromotionVisibilityInput extends PromotionStatusInput {
  placements: PromotionPlacement[];
}

export function isVisible(
  promo: PromotionVisibilityInput,
  now: Date = new Date(),
  placement?: PromotionPlacement,
): boolean {
  if (computeStatus(promo, now) !== 'active') {
    return false;
  }
  if (placement !== undefined) {
    return promo.placements.includes(placement);
  }
  return true;
}
