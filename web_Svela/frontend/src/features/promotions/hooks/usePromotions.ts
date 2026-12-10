'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  activatePromotion,
  createPromotion,
  duplicatePromotion,
  fetchPromotions,
  pausePromotion,
} from '../api';

import type { CreatePromotion, Promotion } from '@sandravela/contracts';

const PROMOTIONS_KEY = ['admin', 'promotions'] as const;

export function usePromotions(): {
  query: ReturnType<typeof useQuery<Promotion[]>>;
  create: ReturnType<typeof useMutation<Promotion, Error, CreatePromotion>>;
  pause: ReturnType<typeof useMutation<Promotion, Error, string>>;
  activate: ReturnType<typeof useMutation<Promotion, Error, string>>;
  duplicate: ReturnType<typeof useMutation<Promotion, Error, string>>;
} {
  const queryClient = useQueryClient();
  const invalidate = (): Promise<void> =>
    queryClient.invalidateQueries({ queryKey: PROMOTIONS_KEY });

  return {
    query: useQuery({ queryKey: PROMOTIONS_KEY, queryFn: fetchPromotions }),
    create: useMutation({ mutationFn: createPromotion, onSuccess: invalidate }),
    pause: useMutation({ mutationFn: pausePromotion, onSuccess: invalidate }),
    activate: useMutation({ mutationFn: activatePromotion, onSuccess: invalidate }),
    duplicate: useMutation({ mutationFn: duplicatePromotion, onSuccess: invalidate }),
  };
}
