'use client';

import { WhatsAppIcon } from '@/components/brand';
import { trackGaEvent } from '@/lib/analytics';
import { buildWhatsappUrl } from '@/lib/whatsapp';

import type { ReactElement } from 'react';

export interface WhatsAppFabProps {
  whatsapp: string;
}

/** Botón fijo de WhatsApp, visible en todas las páginas (en móvil lo cubre la barra inferior). */
export function WhatsAppFab({ whatsapp }: WhatsAppFabProps): ReactElement {
  return (
    <a
      href={buildWhatsappUrl(whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackGaEvent('click_whatsapp', { source: 'fab' })}
      className="group fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-full bg-[#25D366] py-3 pl-4 pr-5 font-semibold text-ink shadow-[0_12px_30px_rgb(37_211_102/0.35)] transition-transform hover:-translate-y-1 md:flex"
    >
      <span className="relative flex">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/50 motion-reduce:hidden" />
        <WhatsAppIcon size={24} className="relative" />
      </span>
      Escríbeme por WhatsApp
    </a>
  );
}
