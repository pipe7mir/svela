'use client';

import Link from 'next/link';

import { Button, Field, Input, Textarea } from '@/components/ui';
import { SITE_CONFIG } from '@/config';

import { BookingConfirmation } from '../components/BookingConfirmation';
import { useLeadForm } from '../hooks/useLeadForm';

import type { ReactElement } from 'react';

export interface LeadFormProps {
  source: string;
  slotLabel?: string | undefined;
}

export function LeadForm({ source, slotLabel }: LeadFormProps): ReactElement {
  const { sentName, errorMsg, form, onSubmit, resetForm } = useLeadForm(source, slotLabel);
  const { register, handleSubmit, formState } = form;

  if (sentName) {
    return <BookingConfirmation name={sentName} slotLabel={slotLabel} onNewBooking={resetForm} />;
  }

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-4">
      <Field label="Nombre completo" htmlFor="lead-name" error={formState.errors.name?.message}>
        <Input id="lead-name" placeholder="Tu nombre" {...register('name')} />
      </Field>
      <Field label="Teléfono o correo" htmlFor="lead-contact" error={formState.errors.contact?.message}>
        <Input id="lead-contact" placeholder="300 000 0000 o correo" {...register('contact')} />
      </Field>
      <Field label="Mensaje" htmlFor="lead-message" error={formState.errors.message?.message}>
        <Textarea id="lead-message" placeholder="Cuéntame brevemente..." {...register('message')} />
      </Field>
      <label className="flex items-start gap-2 text-xs text-ink-soft">
        <input type="checkbox" {...register('dataConsent')} className="mt-0.5" />
        <span>
          {SITE_CONFIG.consentNotice}{' '}
          <Link href="/legal/privacidad" className="underline">Ver política</Link>
        </span>
      </label>
      {errorMsg ? <span className="text-xs text-terracota-cta">{errorMsg}</span> : null}
      <Button type="submit" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? 'Enviando...' : 'Confirmar reserva'}
      </Button>
    </form>
  );
}
