import { ParallaxImage } from '@/components/motion';
import { PORTRAITS } from '@/config';

import { AboutBioColumn } from './AboutBioColumn';

import type { HomeContent } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface AboutSplitProps {
  home: HomeContent;
}

/** Biografía con tratamiento cinematográfico: retrato en parallax que se funde en un degradado profundo. */
export function AboutSplit({ home }: AboutSplitProps): ReactElement {
  const portraitSrc = home.heroImage?.url ?? PORTRAITS.hero;
  const portraitAlt = home.heroImage?.alt ?? 'Sandra Vela, psicóloga clínica';

  return (
    <section id="sobre-mi" className="mx-auto mt-28 max-w-6xl scroll-mt-28 px-4">
      <div className="relative grid overflow-hidden rounded-[44px] text-white shadow-[0_40px_80px_-30px_rgba(30,38,33,0.55)] md:grid-cols-12">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(135deg,#1e2621_0%,#2f3a31_40%,#5b4234_75%,#8a5a44_100%)]" />
        <div className="relative min-h-[420px] md:col-span-5 md:min-h-[620px]">
          <ParallaxImage src={portraitSrc} alt={portraitAlt} className="absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1e2621] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#2b352d]" />
        </div>
        <AboutBioColumn home={home} />
      </div>
    </section>
  );
}
