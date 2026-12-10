import { Isotipo } from '@/components/brand';
import { Reveal } from '@/components/motion';
import { Button } from '@/components/ui';
import { SITE_CONFIG } from '@/config';

import type { ReactElement } from 'react';

export interface CtaFinalProps {
  whatsapp: string;
}

/** Cierre con degradado vivo terracota → ocre → oliva que se desplaza muy lento. */
export function CtaFinal(_props: CtaFinalProps): ReactElement {
  return (
    <Reveal className="mx-auto mt-28 max-w-6xl px-4">
      <section className="gradient-drift relative overflow-hidden rounded-[44px] bg-[linear-gradient(115deg,#9a4b32_0%,#bd6f45_28%,#c39443_52%,#8a9358_76%,#56663d_100%)] px-6 py-16 text-center text-white shadow-[0_40px_80px_-30px_rgba(120,70,45,0.55)] md:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(35,28,22,0.22)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.16),transparent_60%)]" />
        <div aria-hidden="true" className="absolute -right-10 -bottom-10 opacity-15">
          <Isotipo size={220} />
        </div>
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-5">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Cuando estés lista o listo</span>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">Dar el primer paso también cuenta.</h2>
          <p className="text-lg text-white/90">No tienes que resolverlo todo hoy. {SITE_CONFIG.afterContactNotice}</p>
          <Button href="/#agenda" variant="light" size="lg" className="mt-2 shadow-lg">
            Agenda tu cita
          </Button>
        </div>
      </section>
    </Reveal>
  );
}
