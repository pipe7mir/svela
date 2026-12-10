import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';

import { useHomeContentForm } from './useHomeContentForm';

import type { ReactElement } from 'react';

export function HomeContentSection(): ReactElement {
  const { form, isPending, isSuccess, save } = useHomeContentForm();

  return (
    <FormSection title="Contenido principal de la landing (Inicio y Sobre mí)">
      <form onSubmit={(e) => void form.handleSubmit(save)(e)} className="flex flex-col gap-4">
        <Field label="Título principal (Hero)" htmlFor="home-hero-title">
          <Input id="home-hero-title" {...form.register('heroTitle')} />
        </Field>
        <Field label="Subtítulo del Hero" htmlFor="home-hero-sub">
          <Textarea id="home-hero-sub" rows={2} {...form.register('heroSubtitle')} />
        </Field>
        <Field label="Texto del botón principal (CTA)" htmlFor="home-hero-cta">
          <Input id="home-hero-cta" {...form.register('heroCtaLabel')} />
        </Field>
        <Field label="Título de sección Sobre mí" htmlFor="home-bio-title">
          <Input id="home-bio-title" {...form.register('bioTitle')} />
        </Field>
        <Field label="Biografía en portada" htmlFor="home-bio-content">
          <Textarea id="home-bio-content" rows={4} {...form.register('bioContent')} />
        </Field>
        <Button type="submit" disabled={isPending} className="w-fit">
          {isPending ? 'Guardando...' : 'Guardar portada'}
        </Button>
        {isSuccess ? <span className="text-xs font-medium text-oliva-text">Portada actualizada</span> : null}
      </form>
    </FormSection>
  );
}
