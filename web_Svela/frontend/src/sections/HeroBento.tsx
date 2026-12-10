import { Reveal, RotatingTopic } from '@/components/motion';
import { HandUnderline } from '@/components/patterns';
import { Button, Heading, Pill, Text } from '@/components/ui';
import { ROTATING_TOPICS, SITE_CONFIG } from '@/config';

import { HeroPortrait } from './HeroPortrait';

import type { HomeContent, Settings } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface HeroBentoProps {
  home: HomeContent;
  settings: Settings;
}

function splitHeroTitle(title: string): { lead: string; accent: string } {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { lead: '', accent: title.trim() };
  }
  const accent = words.pop() ?? '';
  return { lead: `${words.join(' ')} `, accent };
}

export function HeroBento({ home, settings }: HeroBentoProps): ReactElement {
  const { lead, accent } = splitHeroTitle(home.heroTitle);

  return (
    <section className="mx-auto mt-10 grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-12 lg:gap-8">
      <Reveal delay={0.05} className="flex flex-col gap-7 lg:col-span-7">
        <Pill tone="oliva" className="w-fit uppercase tracking-widest">
          Psicóloga clínica · {settings.city} y online
        </Pill>
        <Heading as="h1" size="hero">
          {lead}
          <HandUnderline>{accent}</HandUnderline>
        </Heading>
        <p className="text-xl text-ink-soft md:text-2xl">
          Te acompaño con <RotatingTopic topics={ROTATING_TOPICS} />
        </p>
        <Text size="lg" className="max-w-xl">{home.heroSubtitle}</Text>
        <div className="flex flex-wrap gap-3">
          <Button href="/#agenda" size="lg">{home.heroCtaLabel}</Button>
          <a href="#como-te-sientes" className="self-center text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-ink">
            ¿No sabes por dónde empezar?
          </a>
        </div>
        <p className="pt-2 text-sm text-ink-soft">
          {SITE_CONFIG.experienceYears} {SITE_CONFIG.experienceLabel} · Colpsic {SITE_CONFIG.professionalCardLabel.toLowerCase()}
        </p>
      </Reveal>
      <Reveal delay={0.2} className="lg:col-span-5">
        <HeroPortrait schedule={settings.schedule} heroImage={home.heroImage} />
      </Reveal>
    </section>
  );
}
