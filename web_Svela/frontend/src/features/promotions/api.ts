import { apiFetch } from '@/lib/api-client';

import type { CreatePromotion, Promotion } from '@sandravela/contracts';

export function fetchPromotions(): Promise<Promotion[]> {
  return apiFetch<Promotion[]>({ path: '/admin/promotions', auth: true });
}

export function createPromotion(dto: CreatePromotion): Promise<Promotion> {
  return apiFetch<Promotion>({
    path: '/admin/promotions',
    method: 'POST',
    body: dto,
    auth: true,
  });
}

export function pausePromotion(id: string): Promise<Promotion> {
  return apiFetch<Promotion>({
    path: `/admin/promotions/${id}/pause`,
    method: 'POST',
    auth: true,
  });
}

export function activatePromotion(id: string): Promise<Promotion> {
  return apiFetch<Promotion>({
    path: `/admin/promotions/${id}/activate`,
    method: 'POST',
    auth: true,
  });
}

export function duplicatePromotion(id: string): Promise<Promotion> {
  return apiFetch<Promotion>({
    path: `/admin/promotions/${id}/duplicate`,
    method: 'POST',
    auth: true,
  });
}
