import { PrismaClient } from '@prisma/client';

const SINGLETON_ID = 'singleton';

export async function seedSettingsAndHome(prisma: PrismaClient): Promise<void> {
  await prisma.settings.upsert({
    where: { id: SINGLETON_ID },
    update: {},
    create: {
      id: SINGLETON_ID,
      whatsapp: '[WHATSAPP]',
      city: '[CIUDAD]',
      modality: 'Presencial en [CIUDAD] y online',
      schedule: 'Lunes a viernes · 8:00 a.m. - 6:00 p.m.',
      socials: {},
      curtainEnabled: true,
      seo: {
        title: 'Sandra Vela · Psicóloga clínica [PRUEBA]',
        description: 'Atención psicológica clínica en [CIUDAD] y modalidad online.',
        noIndex: false,
      },
    },
  });

  await prisma.homeContent.upsert({
    where: { id: SINGLETON_ID },
    update: {},
    create: {
      id: SINGLETON_ID,
      heroTitle: 'Crecer también es aprender a escucharte.',
      heroSubtitle: 'Un espacio seguro y confidencial para hablar de lo que sientes, a tu ritmo y sin juicios. Presencial en [CIUDAD] y online.',
      heroCtaLabel: 'Agenda tu cita',
      bioTitle: 'Sobre mí',
      bioContent:
        '[NOTA PERSONAL DE SANDRA: en primera persona, por qué hace este trabajo y cómo acompaña. 3 a 4 frases.]',
    },
  });
}
