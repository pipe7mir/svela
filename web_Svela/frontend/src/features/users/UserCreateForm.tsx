'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreateUserSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreateUser, UserResponse } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export function UserCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreateUser) =>
      apiFetch<UserResponse>({ path: '/admin/users', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'users'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreateUser>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: { role: 'EDITOR' },
  });

  const onSubmit = async (vals: CreateUser): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Crear usuario" description="Solo disponible para administradores.">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Correo" htmlFor="user-email" error={formState.errors.email?.message}>
          <Input id="user-email" type="email" {...register('email')} />
        </Field>
        <Field label="Contraseña" htmlFor="user-pass" error={formState.errors.password?.message}>
          <Input id="user-pass" type="password" {...register('password')} />
        </Field>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Creando...' : 'Crear editor'}
        </Button>
      </form>
    </FormSection>
  );
}
