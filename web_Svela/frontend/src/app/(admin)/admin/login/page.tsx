import { BackgroundBlobs } from '@/components/layout';
import { Heading, Island, Pill, Text } from '@/components/ui';
import { LoginBrandPanel } from '@/features/auth/LoginBrandPanel';
import { LoginForm } from '@/features/auth/LoginForm';

import type { ReactElement } from 'react';

export default function AdminLoginPage(): ReactElement {
  return (
    <main className="relative flex min-h-screen items-center justify-center p-4 md:p-8">
      <BackgroundBlobs />
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-12">
        <LoginBrandPanel />
        <Island size="lg" tone="glass-strong" className="flex flex-col justify-center gap-5 rounded-[36px] lg:col-span-7">
          <Pill tone="oliva" className="w-fit">Acceso profesional</Pill>
          <Heading as="h1" size="section">Bienvenida de nuevo</Heading>
          <Text size="sm" tone="muted">Ingresa tus credenciales para administrar el sitio web.</Text>
          <LoginForm />
        </Island>
      </div>
    </main>
  );
}
