import { PrismaClient, ServiceModality, UserRole } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();
const SINGLETON_ID = 'singleton';

const SEED_SERVICES = [
  {
    title: 'Psicoterapia Individual',
    slug: 'psicoterapia-individual',
    summary: 'Acompañamiento clínico personalizado para adultos.',
    description: '[DESCRIPCIÓN DEL SERVICIO: Psicoterapia Individual]',
    durationMinutes: 50,
    priceAmount: 0, // [PRECIO]
    modality: ServiceModality.hybrid,
    order: 1,
  },
  {
    title: 'Terapia de Pareja',
    slug: 'terapia-de-pareja',
    summary: 'Espacio clínico para fortalecer la comunicación y el vínculo.',
    description: '[DESCRIPCIÓN DEL SERVICIO: Terapia de Pareja]',
    durationMinutes: 60,
    priceAmount: 0, // [PRECIO]
    modality: ServiceModality.hybrid,
    order: 2,
  },
  {
    title: 'Evaluación Psicológica',
    slug: 'evaluacion-psicologica',
    summary: 'Valoración clínica integral y plan terapéutico.',
    description: '[DESCRIPCIÓN DEL SERVICIO: Evaluación Psicológica]',
    durationMinutes: 60,
    priceAmount: 0, // [PRECIO]
    modality: ServiceModality.online,
    order: 3,
  },
  {
    title: 'Acompañamiento en Ansiedad y Estrés',
    slug: 'acompanamiento-ansiedad-estres',
    summary: 'Estrategias basadas en evidencia para el manejo emocional.',
    description: '[DESCRIPCIÓN DEL SERVICIO: Ansiedad y Estrés]',
    durationMinutes: 50,
    priceAmount: 0, // [PRECIO]
    modality: ServiceModality.online,
    order: 4,
  },
];

async function seedAdmin(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL ?? 'admin@sandravela.co';
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!password) {
    throw new Error('SEED_ADMIN_PASSWORD environment variable is required to seed admin user');
  }
  const passwordHash = await argon2.hash(password);
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: UserRole.ADMIN, deletedAt: null },
    create: { email, passwordHash, role: UserRole.ADMIN },
  });
}

async function seedSettings(): Promise<void> {
  await prisma.settings.upsert({
    where: { id: SINGLETON_ID },
    update: {},
    create: {
      id: SINGLETON_ID,
      whatsapp: '[WHATSAPP]',
      city: '[CIUDAD]',
      modality: 'Presencial en [CIUDAD] y Online',
      schedule: '[HORARIO_ATENCION]',
      socials: {},
      curtainEnabled: false,
      seo: {
        title: 'Sandra Vela — Psicóloga Clínica',
        description: 'Atención psicológica clínica en [CIUDAD] y modalidad online.',
        noIndex: false,
      },
    },
  });
}

async function seedHomeContent(): Promise<void> {
  await prisma.homeContent.upsert({
    where: { id: SINGLETON_ID },
    update: {},
    create: {
      id: SINGLETON_ID,
      heroTitle: 'Sandra Vela — Psicóloga Clínica',
      heroSubtitle: 'Acompañamiento terapéutico en [CIUDAD] y online.',
      heroCtaLabel: 'Agendar valoración',
      bioTitle: 'Sobre mí',
      bioContent: '[BIOGRAFÍA]',
    },
  });
}

async function seedServices(): Promise<void> {
  for (const item of SEED_SERVICES) {
    await prisma.service.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...item,
        priceCurrency: 'COP',
        isActive: true,
        seo: {
          title: item.title,
          description: item.summary,
          noIndex: false,
        },
      },
    });
  }
}

async function main(): Promise<void> {
  await seedAdmin();
  await seedSettings();
  await seedHomeContent();
  await seedServices();
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
