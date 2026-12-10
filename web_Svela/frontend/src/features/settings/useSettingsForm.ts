'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { apiFetch } from '@/lib/api-client';

import type { Settings, UpdateSettings } from '@sandravela/contracts';

export function useSettingsForm(): {
  form: ReturnType<typeof useForm<UpdateSettings>>;
  isPending: boolean;
  save: (vals: UpdateSettings) => Promise<Settings>;
} {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: () => apiFetch<Settings>({ path: '/admin/settings', auth: true }),
  });

  const mutation = useMutation({
    mutationFn: (body: UpdateSettings) =>
      apiFetch<Settings>({ path: '/admin/settings', method: 'PUT', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] }),
  });

  const form = useForm<UpdateSettings>(data !== undefined ? { values: data } : undefined);
  return { form, isPending: mutation.isPending, save: mutation.mutateAsync };
}
