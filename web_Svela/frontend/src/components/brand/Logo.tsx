import Link from 'next/link';

import { Isotipo } from './Isotipo';
import { Wordmark } from './Wordmark';

import type { ReactElement } from 'react';

export interface LogoProps {
  inverted?: boolean;
  size?: number;
}

const DEFAULT_LOGO_SIZE = 34;

/** En escritorio: isotipo + "SANDRA VELA | PSICÓLOGA". En móvil: solo el isotipo. */
export function Logo({ inverted = false, size = DEFAULT_LOGO_SIZE }: LogoProps): ReactElement {
  return (
    <Link href="/" aria-label="Sandra Vela, psicóloga · Inicio" className="inline-flex items-center gap-3 focus-visible:outline-none">
      <Isotipo size={size} />
      <Wordmark inverted={inverted} layout="inline" className="hidden lg:flex" />
    </Link>
  );
}
