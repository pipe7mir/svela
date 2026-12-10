'use client';

import { Button, Field, Input } from '@/components/ui';

import type { UpdateSettings } from '@sandravela/contracts';
import type { ReactElement } from 'react';
import type { UseFormRegister } from 'react-hook-form';

export interface SettingsFieldsProps {
  register: UseFormRegister<UpdateSettings>;
  isPending: boolean;
}

export function SettingsFields({ register, isPending }: SettingsFieldsProps): ReactElement {
  return (
    <div className="flex flex-col gap-4">
      <Field label="WhatsApp" htmlFor="set-wa">
        <Input id="set-wa" {...register('whatsapp')} />
      </Field>
      <Field label="Ciudad" htmlFor="set-city">
        <Input id="set-city" {...register('city')} />
      </Field>
      <Field label="Modalidad" htmlFor="set-mod">
        <Input id="set-mod" {...register('modality')} />
      </Field>
      <Field label="Horarios" htmlFor="set-sch">
        <Input id="set-sch" {...register('schedule')} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register('curtainEnabled')} />
        <span>Mostrar cortina de entrada una vez por sesión</span>
      </label>
      <Button type="submit" disabled={isPending} className="w-fit">
        {isPending ? 'Guardando...' : 'Guardar ajustes'}
      </Button>
    </div>
  );
}
