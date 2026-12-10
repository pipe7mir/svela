'use client';

import { WhatsAppIcon } from '@/components/brand';
import { Button } from '@/components/ui';
import { trackGaEvent } from '@/lib/analytics';
import { buildWhatsappUrl } from '@/lib/whatsapp';

import type { ReactElement } from 'react';

export interface MobileActionBarProps {
  whatsapp: string;
}

export function MobileActionBar({ whatsapp }: MobileActionBarProps): ReactElement {
  const whatsappHref = buildWhatsappUrl(whatsapp);

  return (
    <div className="glass-strong fixed inset-x-3 bottom-3 z-30 flex gap-2 rounded-full p-2 md:hidden">
      <Button
        href="/agenda"
        className="flex-1"
        onClick={() => {
          trackGaEvent('click_agenda', { source: 'mobile_bar' });
        }}
      >
        Agendar cita
      </Button>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-ink"
        onClick={() => {
          trackGaEvent('click_whatsapp', { source: 'mobile_bar' });
        }}
      >
        <WhatsAppIcon size={20} /> WhatsApp
      </a>
    </div>
  );
}
