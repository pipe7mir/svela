'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreateTestimonialSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreateTestimonial, Testimonial } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export function TestimonialCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreateTestimonial) =>
      apiFetch<Testimonial>({ path: '/admin/testimonials', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'testimonials'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreateTestimonial>({
    resolver: zodResolver(CreateTestimonialSchema),
    defaultValues: { rating: 5, isPublished: true },
  });

  const onSubmit = async (vals: CreateTestimonial): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Nuevo testimonio">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Autor" htmlFor="test-author" error={formState.errors.authorName?.message}>
          <Input id="test-author" {...register('authorName')} />
        </Field>
        <Field label="Testimonio" htmlFor="test-content" error={formState.errors.content?.message}>
          <Textarea id="test-content" {...register('content')} />
        </Field>
        <label className="flex items-center gap-2 text-xs text-ink-soft">
          <input type="checkbox" {...register('consentGiven')} />
          Consentimiento expreso de publicación (obligatorio)
        </label>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Guardando...' : 'Agregar testimonio'}
        </Button>
      </form>
    </FormSection>
  );
}
