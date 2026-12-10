'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema } from '@sandravela/contracts';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { apiFetch, setAccessToken } from '@/lib/api-client';

import type { AuthTokens, LoginDto } from '@sandravela/contracts';

const REDIRECT_DELAY_MS = 750;

export function useLoginForm(): {
  entering: boolean;
  errorMsg: string | null;
  form: ReturnType<typeof useForm<LoginDto>>;
  onSubmit: (values: LoginDto) => Promise<void>;
} {
  const router = useRouter();
  const [entering, setEntering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const form = useForm<LoginDto>({ resolver: zodResolver(LoginSchema) });

  const onSubmit = async (values: LoginDto): Promise<void> => {
    setErrorMsg(null);
    try {
      const res = await apiFetch<AuthTokens>({ path: '/auth/login', method: 'POST', body: values, auth: true });
      setAccessToken(res.accessToken);
      const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `sv_admin_session=1; path=/admin; SameSite=Strict${secureFlag}`;
      setEntering(true);
      window.setTimeout(() => { router.push('/admin'); }, REDIRECT_DELAY_MS);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Correo o contraseña incorrectos');
    }
  };

  return { entering, errorMsg, form, onSubmit };
}
