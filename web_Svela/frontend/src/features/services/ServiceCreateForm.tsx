'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreateServiceSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreateService, Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const DEFAULT_SERVICE: Partial<CreateService> = {
  durationMinutes: 50,
  modality: 'hybrid',
  price: { amount: 0, currency: 'COP' },
  seo: { title: 'Servicio', description: 'Descripción del servicio', noIndex: false },
  isActive: true,
  order: 0,
};

export function ServiceCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreateService) =>
      apiFetch<Service>({ path: '/admin/services', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'services'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreateService>({
    resolver: zodResolver(CreateServiceSchema),
    defaultValues: DEFAULT_SERVICE,
  });

  const onSubmit = async (vals: CreateService): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Nuevo servicio">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Título" htmlFor="srv-title" error={formState.errors.title?.message}>
          <Input id="srv-title" {...register('title')} />
        </Field>
        <Field label="Slug (URL)" htmlFor="srv-slug" error={formState.errors.slug?.message}>
          <Input id="srv-slug" placeholder="terapia-individual" {...register('slug')} />
        </Field>
        <Field label="Resumen" htmlFor="srv-summary" error={formState.errors.summary?.message}>
          <Input id="srv-summary" {...register('summary')} />
        </Field>
        <Field label="Descripción" htmlFor="srv-desc" error={formState.errors.description?.message}>
          <Textarea id="srv-desc" {...register('description')} />
        </Field>
        <Field label="Precio (COP)" htmlFor="srv-price" error={formState.errors.price?.amount?.message}>
          <Input id="srv-price" type="number" {...register('price.amount', { valueAsNumber: true })} />
        </Field>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Guardando...' : 'Crear servicio'}
        </Button>
      </form>
    </FormSection>
  );
}
