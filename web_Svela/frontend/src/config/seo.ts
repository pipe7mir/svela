import { SITE_CONFIG } from './site';

import type { Metadata } from 'next';

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = params.path ? `${SITE_CONFIG.domain}${params.path}` : SITE_CONFIG.domain;
  return {
    title: `${params.title} | ${SITE_CONFIG.fullTitle}`,
    description: params.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${params.title} | ${SITE_CONFIG.fullTitle}`,
      description: params.description,
      url,
      siteName: SITE_CONFIG.fullTitle,
      locale: 'es_CO',
      type: 'website',
    },
  };
}
