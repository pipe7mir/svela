'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

import { Button } from '@/components/ui';
import { buildWhatsappUrl } from '@/lib/whatsapp';

import type { GuideState } from './useServiceGuide';
import type { ReactElement } from 'react';

export interface GuideSummaryProps {
  state: GuideState;
  whatsapp: string;
  onGoTo: (step: number) => void;
  onRestart: () => void;
}

function Chip({ label, onClick }: { label: string; onClick: () => void }): ReactElement {
  return (
    <button type="button" onClick={onClick} className="rounded-full bg-white px-4 py-2 font-serif text-lg text-ink underline-offset-4 hover:underline">
      {label}
    </button>
  );
}

export function GuideSummary({ state, whatsapp, onGoTo, onRestart }: GuideSummaryProps): ReactElement {
  const { service, modality, time } = state;
  const message = `Hola Sandra, quisiera agendar una primera cita de ${service?.title ?? 'terapia'}, ${modality?.label.toLowerCase() ?? ''}, ${time?.label.toLowerCase() ?? ''}.`;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6 rounded-[32px] bg-blob-oliva/25 p-8 md:p-10">
      <p className="font-serif text-3xl text-ink">Así quedaría tu primera conversación</p>
      <div className="flex flex-wrap items-center gap-2 text-ink-soft">
        <Chip label={service?.title ?? ''} onClick={() => onGoTo(0)} />
        <span>·</span>
        <Chip label={modality?.label ?? ''} onClick={() => onGoTo(1)} />
        <span>·</span>
        <Chip label={time?.label ?? ''} onClick={() => onGoTo(2)} />
      </div>
      <p className="text-ink-soft">Puedes tocar cualquiera para cambiarla. Te respondo yo misma en menos de 24 horas hábiles.</p>
      <div className="flex flex-wrap items-center gap-3">
        <Button href={buildWhatsappUrl(whatsapp, message)} external size="lg">Enviar por WhatsApp</Button>
        <Button href="/agenda" variant="glass" size="lg">Prefiero el formulario</Button>
        {service ? <Link href={`/servicios/${service.slug}`} className="text-sm font-semibold text-terracota-cta underline">Saber más de este servicio</Link> : null}
        <button type="button" onClick={onRestart} className="text-sm text-muted underline">Empezar de nuevo</button>
      </div>
    </motion.div>
  );
}
