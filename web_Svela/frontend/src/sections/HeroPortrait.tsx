import { SpinningBadge } from '@/components/motion';
import { HERO_GALLERY, HERO_SATELLITES } from '@/config';
import { CrossfadeFrame } from '@/features/hero/CrossfadeFrame';
import { SandraChip } from '@/features/hero/SandraChip';
import { Satellite } from '@/features/hero/Satellite';

import type { HomeContent } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface HeroPortraitProps {
  schedule: string;
  heroImage?: HomeContent['heroImage'];
}

/** Galería del hero: imagen principal que rota, dos fotos satélite y la presencia de Sandra. */
export function HeroPortrait({ schedule, heroImage }: HeroPortraitProps): ReactElement {
  const [first, second] = HERO_SATELLITES;
  const images = heroImage?.url
    ? [
        { src: heroImage.url, alt: heroImage.alt || 'Sandra Vela, psicóloga clínica', caption: 'Sandra Vela', source: 'Sandra Vela' },
        ...HERO_GALLERY,
      ]
    : HERO_GALLERY;

  return (
    <div className="relative mx-auto w-full max-w-md pb-10 lg:max-w-none">
      <CrossfadeFrame
        images={images}
        className="aspect-[4/5] rounded-t-[999px] rounded-b-[40px] shadow-[0_30px_80px_rgb(60_40_20/0.18)]"
      />
      {first ? (
        <Satellite image={first} className="float-y absolute -right-4 top-14 hidden h-36 w-28 rotate-3 md:block" />
      ) : null}
      {second ? (
        <Satellite image={second} className="float-y-delay absolute -left-10 top-1/2 hidden h-32 w-32 -rotate-3 md:block" />
      ) : null}
      <SpinningBadge
        text="sin juicios · a tu ritmo · con calma · "
        className="absolute -left-4 top-6 hidden h-28 w-28 lg:block"
      />
      <SandraChip schedule={schedule} className="absolute -bottom-2 left-1/2 w-max -translate-x-1/2" />
    </div>
  );
}
