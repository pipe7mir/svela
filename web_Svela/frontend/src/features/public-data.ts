import { cache } from 'react';

import { apiFetch } from '@/lib/api-client';

import type {
  Faq,
  HomeContent,
  PaginationMeta,
  Plan,
  Post,
  Promotion,
  PromotionPlacement,
  Service,
  Settings,
  Testimonial,
} from '@sandravela/contracts';

const FALLBACK_SETTINGS: Settings = {
  whatsapp: '[WHATSAPP]',
  city: '[CIUDAD]',
  modality: 'Presencial en [CIUDAD] y Online',
  schedule: '[HORARIO_ATENCION]',
  socials: {},
  curtainEnabled: false,
  seo: {
    title: 'Sandra Vela — Psicóloga Clínica',
    description: 'Atención psicológica clínica en [CIUDAD] y online.',
    noIndex: false,
  },
};

const FALLBACK_HOME: HomeContent = {
  heroTitle: 'Crecer también es aprender a escucharte.',
  heroSubtitle: 'Acompañamiento psicológico clínico en [CIUDAD] y modalidad online.',
  heroCtaLabel: 'Agenda tu cita',
  bioTitle: 'Sobre mí',
  bioContent: '[BIOGRAFÍA]',
};

const PUBLIC_REVALIDATE_SECONDS = 60;

const cachedGet = cache(async <T>(path: string, tagsKey: string): Promise<T> => {
  return apiFetch<T>({ path, tags: tagsKey.split(','), revalidate: PUBLIC_REVALIDATE_SECONDS });
});

async function safeGet<T>(path: string, tags: string[], fallback: T): Promise<T> {
  try {
    return await cachedGet<T>(path, tags.join(','));
  } catch {
    return fallback;
  }
}

export async function getPublicSettings(): Promise<Settings> {
  return safeGet('/public/settings', ['settings'], FALLBACK_SETTINGS);
}

export async function getPublicHome(): Promise<HomeContent> {
  return safeGet('/public/home', ['home'], FALLBACK_HOME);
}

export async function getPublicServices(): Promise<Service[]> {
  return safeGet('/public/services', ['services'], []);
}

export async function getPublicServiceBySlug(slug: string): Promise<Service | null> {
  return safeGet<Service | null>(`/public/services/${slug}`, ['services'], null);
}

export async function getPublicPlans(): Promise<Plan[]> {
  return safeGet('/public/plans', ['plans'], []);
}

export async function getActivePromotions(placement?: PromotionPlacement): Promise<Promotion[]> {
  const query = placement ? `?placement=${placement}` : '';
  return safeGet(`/public/promotions/active${query}`, ['promotions'], []);
}

export async function getPublicFaqs(): Promise<Faq[]> {
  return safeGet('/public/faqs', ['faqs'], []);
}

export async function getPublicTestimonials(): Promise<Testimonial[]> {
  return safeGet('/public/testimonials', ['testimonials'], []);
}

export async function getPublicPosts(
  page = 1,
  limit = 9,
): Promise<{ items: Post[]; meta: PaginationMeta }> {
  return safeGet(`/public/posts?page=${String(page)}&limit=${String(limit)}`, ['posts'], {
    items: [],
    meta: { page, limit, total: 0, totalPages: 0 },
  });
}

export async function getPublicPostBySlug(slug: string): Promise<Post | null> {
  return safeGet<Post | null>(`/public/posts/${slug}`, ['posts'], null);
}
