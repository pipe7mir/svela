import { SITE_CONFIG } from '@/config';

import type { MetadataRoute } from 'next';

const STATIC_ROUTES = [
  '/',
  '/sobre-mi',
  '/planes',
  '/promociones',
  '/agenda',
  '/blog',
  '/preguntas-frecuentes',
  '/contacto',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified: new Date(),
  }));
}
