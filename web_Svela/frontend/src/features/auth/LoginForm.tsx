'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { TransitionCurtain } from '@/components/motion';
import { Button, Field, Input } from '@/components/ui';

import { useLoginForm } from './useLoginForm';

import type { ReactElement } from 'react';

export function LoginForm(): ReactElement {
  const [showPass, setShowPass] = useState(false);
  const { entering, errorMsg, form, onSubmit } = useLoginForm();

  return (
    <>
      <TransitionCurtain visible={entering} message="Bienvenida a tu espacio de gestión..." />
      <form onSubmit={(e) => void form.handleSubmit(onSubmit)(e)} className="flex flex-col gap-4">
        <Field label="Correo electrónico" htmlFor="login-email" error={form.formState.errors.email?.message}>
          <Input id="login-email" type="email" autoComplete="email" maxLength={160} placeholder="tu@correo.test" {...form.register('email')} />
        </Field>
        <Field label="Contraseña" htmlFor="login-pass" error={form.formState.errors.password?.message}>
          <Input id="login-pass" type={showPass ? 'text' : 'password'} autoComplete="current-password" maxLength={128} {...form.register('password')} />
        </Field>
        <button type="button" onClick={() => { setShowPass((p) => !p); }} className="inline-flex w-fit items-center gap-1.5 text-xs text-muted hover:text-ink">
          {showPass ? <EyeOff size={14} strokeWidth={1.5} /> : <Eye size={14} strokeWidth={1.5} />}
          {showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        </button>
        {errorMsg ? <p role="alert" className="rounded-2xl bg-blob-terracota/30 px-4 py-2.5 text-xs font-medium text-terracota-cta">{errorMsg}</p> : null}
        <Button type="submit" size="lg" disabled={form.formState.isSubmitting} className="liquid-cta mt-2 w-full">
          {form.formState.isSubmitting ? 'Verificando acceso...' : 'Ingresar al panel'}
        </Button>
      </form>
    </>
  );
}
