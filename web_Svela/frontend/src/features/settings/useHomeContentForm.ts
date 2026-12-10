'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { apiFetch } from '@/lib/api-client';

import type { HomeContent, UpdateHomeContent } from '@sandravela/contracts';

export function useHomeContentForm(): {
  form: ReturnType<typeof useForm<UpdateHomeContent>>;
  isPending: boolean;
  isSuccess: boolean;
  save: (vals: UpdateHomeContent) => Promise<HomeContent>;
} {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ['admin', 'home'],
    queryFn: () => apiFetch<HomeContent>({ path: '/admin/home', auth: true }),
  });

  const mutation = useMutation({
    mutationFn: (body: UpdateHomeContent) =>
      apiFetch<HomeContent>({ path: '/admin/home', method: 'PUT', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'home'] }),
  });

  const form = useForm<UpdateHomeContent>(data !== undefined ? { values: data } : undefined);
  return {
    form,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    save: mutation.mutateAsync,
  };
}
