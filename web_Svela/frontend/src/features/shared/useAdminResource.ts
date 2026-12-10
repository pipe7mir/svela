'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiFetch } from '@/lib/api-client';

export interface PaginatedResponse<T> {
  items: T[];
}

export function useAdminResource<T extends { id: string }>(
  key: string,
  endpoint: string,
): {
  query: ReturnType<typeof useQuery<PaginatedResponse<T>>>;
  remove: ReturnType<typeof useMutation<undefined, Error, string>>;
} {
  const queryClient = useQueryClient();

  return {
    query: useQuery({
      queryKey: ['admin', key],
      queryFn: () => apiFetch<PaginatedResponse<T>>({ path: endpoint, auth: true }),
    }),
    remove: useMutation({
      mutationFn: (id: string) =>
        apiFetch<undefined>({ path: `${endpoint}/${id}`, method: 'DELETE', auth: true }),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', key] }),
    }),
  };
}
