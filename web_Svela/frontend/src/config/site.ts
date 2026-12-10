export const SITE_CONFIG = {
  brandName: 'SANDRA VELA',
  brandSubtitle: 'PSICÓLOGA',
  fullTitle: 'Sandra Vela · Psicóloga clínica',
  email: 'consultas@sandravela.co',
  domain: 'https://sandravela.co',
  professionalCardLabel: 'Tarjeta profesional vigente',
  experienceYears: '10+',
  experienceLabel: 'años acompañando procesos',
  defaultWhatsappMessage: 'Hola Sandra, quisiera información para agendar una cita.',
  consentNotice:
    'Autorizo el tratamiento de mis datos personales según la Ley 1581 de 2012 y la política de privacidad.',
  afterContactNotice:
    'Te respondo yo misma en menos de 24 horas hábiles. En la primera conversación no tienes que saber qué decir; empezamos por donde puedas.',
} as const;

/** Foto de Sandra tomada de sandravela.co. Se usa mientras no haya una cargada desde el panel. */
export const DEFAULT_PORTRAIT = {
  url: 'https://www.sandravela.co/api/public/profile-images/73a690d5-1081-441b-bd2b-274b134f59a6.jpg',
  alt: 'Sandra Vela, psicóloga clínica',
} as const;

export const CRISIS_LINE = {
  number: '106',
  emergency: '123',
  text: 'Si estás en una crisis o sientes que puedes hacerte daño, llama gratis a la Línea 106, disponible las 24 horas en toda Colombia. Si hay peligro inmediato, marca 123.',
} as const;

/**
 * Fotos de Sandra. Para usar una segunda foto en "Sobre mí", guárdala en
 * apps/web/public/images/sandra-consulta.jpg y cambia `about` a '/images/sandra-consulta.jpg'.
 */
export const PORTRAITS = {
  hero: DEFAULT_PORTRAIT.url,
  about: null as string | null,
} as const;
