import {
  PrismaClient,
  PromotionCtaTarget,
  PromotionPlacement,
  PromotionStatus,
  PromotionType,
} from '@prisma/client';

const DAY_MS = 86_400_000;

export async function seedPromotions(prisma: PrismaClient): Promise<void> {
  const existing = await prisma.promotion.count();
  if (existing > 0) {
    return;
  }
  const now = Date.now();
  await prisma.promotion.createMany({
    data: [
      {
        title: 'Valoración inicial con 20% OFF [PRUEBA]',
        description: 'Promoción activa en barra superior.',
        type: PromotionType.percentage,
        value: 20,
        startsAt: new Date(now - DAY_MS),
        endsAt: new Date(now + 15 * DAY_MS),
        placements: [PromotionPlacement.topbar],
        ctaLabel: 'Agendar ahora',
        ctaTarget: PromotionCtaTarget.booking,
        status: PromotionStatus.active,
      },
      {
        title: 'Bono Plan 4 Sesiones [PRUEBA]',
        description: 'Promoción activa en planes.',
        type: PromotionType.fixed,
        value: 50_000,
        startsAt: new Date(now - DAY_MS),
        endsAt: new Date(now + 20 * DAY_MS),
        placements: [PromotionPlacement.plans],
        ctaLabel: 'Ver planes',
        ctaTarget: PromotionCtaTarget.booking,
        status: PromotionStatus.active,
      },
      {
        title: 'Jornada de Bienestar [PRUEBA PROGRAMADA]',
        description: 'Inicia dentro de 7 días.',
        type: PromotionType.free_assessment,
        value: 0,
        startsAt: new Date(now + 7 * DAY_MS),
        endsAt: new Date(now + 21 * DAY_MS),
        placements: [PromotionPlacement.hero],
        ctaLabel: 'Próximamente',
        ctaTarget: PromotionCtaTarget.whatsapp,
        status: PromotionStatus.scheduled,
      },
      {
        title: 'Promoción Vencida [PRUEBA]',
        description: 'Debe permanecer oculta en endpoints públicos.',
        type: PromotionType.percentage,
        value: 10,
        startsAt: new Date(now - 10 * DAY_MS),
        endsAt: new Date(now - DAY_MS),
        placements: [PromotionPlacement.topbar, PromotionPlacement.plans],
        ctaLabel: 'Expirada',
        ctaTarget: PromotionCtaTarget.url,
        status: PromotionStatus.expired,
      },
    ],
  });
}
