'use client';

import { FormSection } from '@/components/admin';
import { Heading } from '@/components/ui';

import { HomeContentSection } from './HomeContentSection';
import { SettingsFields } from './SettingsFields';
import { useSettingsForm } from './useSettingsForm';

import type { ReactElement } from 'react';

export function SettingsForm(): ReactElement {
  const { form, isPending, save } = useSettingsForm();

  return (
    <>
      <Heading as="h1" size="section" className="mb-6">
        Ajustes del sitio
      </Heading>
      <FormSection title="Configuración general">
        <form onSubmit={(e) => void form.handleSubmit(save)(e)}>
          <SettingsFields register={form.register} isPending={isPending} />
        </form>
      </FormSection>
      <HomeContentSection />
    </>
  );
}
