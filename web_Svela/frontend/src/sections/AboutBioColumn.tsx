import { Award, GraduationCap, HeartHandshake } from 'lucide-react';

import { Isotipo } from '@/components/brand';
import { Stagger } from '@/components/motion';
import { Button } from '@/components/ui';
import { SITE_CONFIG } from '@/config';

import type { HomeContent } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const CREDENTIALS = [
  { icon: Award, value: SITE_CONFIG.experienceYears, label: SITE_CONFIG.experienceLabel },
  { icon: GraduationCap, value: 'Colpsic', label: 'tarjeta profesional vigente' },
  { icon: HeartHandshake, value: 'Clínico', label: 'enfoque terapéutico integral' },
] as const;

export interface AboutBioColumnProps {
  home: HomeContent;
}

export function AboutBioColumn({ home }: AboutBioColumnProps): ReactElement {
  return (
    <Stagger className="relative flex flex-col justify-center gap-6 p-8 md:col-span-7 md:p-14">
      <div className="flex items-center gap-3">
        <Isotipo size={30} />
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E8C98A]">Sobre mí</span>
      </div>
      <h2 className="font-serif text-4xl leading-tight md:text-6xl">{home.bioTitle}</h2>
      <p className="font-serif text-xl leading-relaxed text-white/85 md:text-2xl">{home.bioContent}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {CREDENTIALS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="rounded-2xl bg-white/10 p-4 backdrop-blur-md">
            <Icon size={18} strokeWidth={1.5} className="text-[#E8C98A]" />
            <p className="mt-2 font-serif text-2xl">{value}</p>
            <p className="text-xs text-white/70">{label}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="font-brand text-3xl italic text-[#F1D9B5]">Sandra Vela</span>
        <Button href="/sobre-mi" variant="light">Conoce cómo trabajo</Button>
      </div>
    </Stagger>
  );
}
