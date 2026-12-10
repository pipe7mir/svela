import { PrismaClient, ServiceModality } from '@prisma/client';

const SEED_SERVICES = [
  {
    title: 'Terapia individual [PRUEBA]',
    slug: 'psicoterapia-individual-prueba',
    summary: 'Para cuando sientes que algo pesa y no sabes bien qué es.',
    description: 'Servicio de prueba para validar listado y detalle.',
    durationMinutes: 50,
    priceAmount: 0,
    modality: ServiceModality.hybrid,
    order: 1,
  },
  {
    title: 'Terapia de pareja [PRUEBA]',
    slug: 'terapia-de-pareja-prueba',
    summary: 'Para volver a hablar sin que cada conversación termine en pelea.',
    description: 'Servicio de prueba para terapia de pareja.',
    durationMinutes: 60,
    priceAmount: 0,
    modality: ServiceModality.hybrid,
    order: 2,
  },
  {
    title: 'Evaluación psicológica [PRUEBA]',
    slug: 'evaluacion-psicologica-prueba',
    summary: 'Para entender qué te está pasando y decidir juntos el camino.',
    description: 'Servicio de prueba para evaluación.',
    durationMinutes: 60,
    priceAmount: 0,
    modality: ServiceModality.online,
    order: 3,
  },
  {
    title: 'Ansiedad y estrés [PRUEBA]',
    slug: 'ansiedad-y-estres-prueba',
    summary: 'Para que la cabeza vuelva a darte un respiro.',
    description: 'Servicio de prueba para ansiedad.',
    durationMinutes: 50,
    priceAmount: 0,
    modality: ServiceModality.online,
    order: 4,
  },
];

const SEED_PLANS = [
  {
    name: 'Una conversación [PRUEBA]',
    slug: 'sesion-unica-prueba',
    description: 'Para conocernos y ver si este espacio es para ti.',
    sessionsCount: 1,
    priceAmount: 0,
    features: ['Sesión de 50 minutos, sin afanes', 'Presencial en [CIUDAD] u online'],
    isFeatured: false,
    order: 1,
  },
  {
    name: 'Un mes de acompañamiento [PRUEBA]',
    slug: 'proceso-4-sesiones-prueba',
    description: 'Para quien quiere darse un tiempo constante y empezar a notar cambios.',
    sessionsCount: 4,
    priceAmount: 0,
    features: ['4 sesiones de 50 min', 'Un encuentro por semana', 'Ejercicios para practicar entre sesiones'],
    isFeatured: true,
    order: 2,
  },
  {
    name: 'Dos meses de acompañamiento [PRUEBA]',
    slug: 'proceso-8-sesiones-prueba',
    description: 'Para procesos que necesitan más tiempo y profundidad.',
    sessionsCount: 8,
    priceAmount: 0,
    features: ['8 sesiones de 50 min', 'Prioridad para elegir horario', 'Una conversación de balance a mitad del proceso'],
    isFeatured: false,
    order: 3,
  },
];

export async function seedServicesAndPlans(prisma: PrismaClient): Promise<void> {
  for (const item of SEED_SERVICES) {
    await prisma.service.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...item,
        priceCurrency: 'COP',
        isActive: true,
        seo: { title: item.title, description: item.summary, noIndex: false },
      },
    });
  }
  for (const plan of SEED_PLANS) {
    await prisma.plan.upsert({
      where: { slug: plan.slug },
      update: {},
      create: { ...plan, priceCurrency: 'COP', serviceIds: [], isActive: true },
    });
  }
}
