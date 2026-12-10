'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreatePromotionSchema } from '@sandravela/contracts';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';

import { PromotionFields } from './PromotionFields';
import { PromotionPreview } from '../components/PromotionPreview';

import type { CreatePromotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface PromotionFormProps {
  onSubmit: (values: CreatePromotion) => Promise<void>;
  isPending: boolean;
}

export function PromotionForm({ onSubmit, isPending }: PromotionFormProps): ReactElement {
  const { register, watch, handleSubmit, formState } = useForm<CreatePromotion>({
    resolver: zodResolver(CreatePromotionSchema),
    defaultValues: {
      type: 'percentage',
      value: 15,
      serviceIds: [],
      placements: ['topbar'],
      ctaTarget: 'whatsapp',
      status: 'draft',
    },
  });
  const [title, description, ctaLabel] = watch(['title', 'description', 'ctaLabel']);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <FormSection
        title="Nueva promoción"
        description="Validada con el contrato compartido."
        className="lg:col-span-7"
      >
        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)}>
          <PromotionFields register={register} errors={formState.errors} isPending={isPending} />
        </form>
      </FormSection>
      <div className="lg:col-span-5">
        <PromotionPreview title={title} description={description} ctaLabel={ctaLabel} />
      </div>
    </div>
  );
}
