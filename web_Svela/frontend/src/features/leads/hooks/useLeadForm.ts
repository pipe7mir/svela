'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreateLeadSchema } from '@sandravela/contracts';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { apiFetch } from '@/lib/api-client';

import type { CreateLead } from '@sandravela/contracts';

export function useLeadForm(source: string, slotLabel?: string): {
  sentName: string | null;
  errorMsg: string | null;
  form: ReturnType<typeof useForm<CreateLead>>;
  onSubmit: (values: CreateLead) => Promise<void>;
  resetForm: () => void;
} {
  const [sentName, setSentName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const form = useForm<CreateLead>({
    resolver: zodResolver(CreateLeadSchema),
    defaultValues: {
      source,
      message: slotLabel ? `Solicitud de cita para ${slotLabel}. ` : '',
    },
  });

  const onSubmit = async (values: CreateLead): Promise<void> => {
    setErrorMsg(null);
    try {
      await apiFetch({ path: '/public/leads', method: 'POST', body: values });
      setSentName(values.name);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo enviar tu solicitud');
    }
  };

  const resetForm = (): void => {
    setSentName(null);
    form.reset({ source, message: '' });
  };

  return { sentName, errorMsg, form, onSubmit, resetForm };
}
