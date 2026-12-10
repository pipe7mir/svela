'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreatePlanSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreatePlan, Plan } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const DEFAULT_PLAN: Partial<CreatePlan> = {
  sessionsCount: 4,
  price: { amount: 0, currency: 'COP' },
  features: ['50 minutos por sesión'],
  serviceIds: [],
  isFeatured: false,
  isActive: true,
  order: 0,
};

export function PlanCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreatePlan) =>
      apiFetch<Plan>({ path: '/admin/plans', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'plans'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreatePlan>({
    resolver: zodResolver(CreatePlanSchema),
    defaultValues: DEFAULT_PLAN,
  });

  const onSubmit = async (vals: CreatePlan): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Nuevo plan">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Nombre" htmlFor="plan-name" error={formState.errors.name?.message}>
          <Input id="plan-name" {...register('name')} />
        </Field>
        <Field label="Slug (URL)" htmlFor="plan-slug" error={formState.errors.slug?.message}>
          <Input id="plan-slug" placeholder="plan-4-sesiones" {...register('slug')} />
        </Field>
        <Field label="Descripción" htmlFor="plan-desc" error={formState.errors.description?.message}>
          <Textarea id="plan-desc" {...register('description')} />
        </Field>
        <Field label="Sesiones" htmlFor="plan-sessions" error={formState.errors.sessionsCount?.message}>
          <Input id="plan-sessions" type="number" {...register('sessionsCount', { valueAsNumber: true })} />
        </Field>
        <Field label="Precio (COP)" htmlFor="plan-price" error={formState.errors.price?.amount?.message}>
          <Input id="plan-price" type="number" {...register('price.amount', { valueAsNumber: true })} />
        </Field>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Guardando...' : 'Crear plan'}
        </Button>
      </form>
    </FormSection>
  );
}
