'use client';

import { Button, Field, Input, Textarea } from '@/components/ui';

import type { CreatePromotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

export interface PromotionFieldsProps {
  register: UseFormRegister<CreatePromotion>;
  errors: FieldErrors<CreatePromotion>;
  isPending: boolean;
}

export function PromotionFields({
  register,
  errors,
  isPending,
}: PromotionFieldsProps): ReactElement {
  return (
    <div className="flex flex-col gap-3">
      <Field label="Título" htmlFor="promo-title" error={errors.title?.message}>
        <Input id="promo-title" {...register('title')} />
      </Field>
      <Field label="Descripción" htmlFor="promo-desc" error={errors.description?.message}>
        <Textarea id="promo-desc" {...register('description')} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Valor" htmlFor="promo-val" error={errors.value?.message}>
          <Input id="promo-val" type="number" {...register('value', { valueAsNumber: true })} />
        </Field>
        <Field label="Texto CTA" htmlFor="promo-cta" error={errors.ctaLabel?.message}>
          <Input id="promo-cta" {...register('ctaLabel')} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Inicio" htmlFor="promo-start" error={errors.startsAt?.message}>
          <Input id="promo-start" type="datetime-local" {...register('startsAt')} />
        </Field>
        <Field label="Fin (obligatorio)" htmlFor="promo-end" error={errors.endsAt?.message}>
          <Input id="promo-end" type="datetime-local" {...register('endsAt')} />
        </Field>
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Guardando...' : 'Crear promoción'}
      </Button>
    </div>
  );
}
