'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreateFaqSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreateFaq, Faq } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export function FaqCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreateFaq) =>
      apiFetch<Faq>({ path: '/admin/faqs', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'faqs'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreateFaq>({
    resolver: zodResolver(CreateFaqSchema),
    defaultValues: { order: 0, isPublished: true },
  });

  const onSubmit = async (vals: CreateFaq): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Nueva pregunta frecuente">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Pregunta" htmlFor="faq-q" error={formState.errors.question?.message}>
          <Input id="faq-q" {...register('question')} />
        </Field>
        <Field label="Respuesta" htmlFor="faq-a" error={formState.errors.answer?.message}>
          <Textarea id="faq-a" {...register('answer')} />
        </Field>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Guardando...' : 'Agregar pregunta'}
        </Button>
      </form>
    </FormSection>
  );
}
