import { Injectable } from '@nestjs/common';
import { Prisma, Promotion, PromotionPlacement, PromotionStatus } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

import type { PromotionWithRelations } from './promotions.mapper';
import type { TrackPromotion } from '@sandravela/contracts';

@Injectable()
export class PromotionsRepository extends BaseRepository<
  Promotion,
  Prisma.PromotionCreateInput,
  Prisma.PromotionUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.promotion as unknown as PrismaModelDelegate<
        Promotion,
        Prisma.PromotionCreateInput,
        Prisma.PromotionUpdateInput
      >,
    );
  }

  public async findAllWithRelations(): Promise<PromotionWithRelations[]> {
    return this.prisma.promotion.findMany({
      where: { deletedAt: null },
      include: { services: true, _count: { select: { uses: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  public async findByIdWithRelations(id: string): Promise<PromotionWithRelations | null> {
    return this.prisma.promotion.findFirst({
      where: { id, deletedAt: null },
      include: { services: true, _count: { select: { uses: true } } },
    });
  }

  public async findActiveCandidates(
    placement?: PromotionPlacement,
  ): Promise<PromotionWithRelations[]> {
    const now = new Date();
    return this.prisma.promotion.findMany({
      where: {
        deletedAt: null,
        status: PromotionStatus.active,
        startsAt: { lte: now },
        endsAt: { gt: now },
        ...(placement !== undefined ? { placements: { has: placement } } : {}),
      },
      include: { services: true, _count: { select: { uses: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  public async expireOverdue(now: Date): Promise<number> {
    const result = await this.prisma.promotion.updateMany({
      where: {
        deletedAt: null,
        status: { in: [PromotionStatus.active, PromotionStatus.scheduled] },
        endsAt: { lte: now },
      },
      data: { status: PromotionStatus.expired },
    });
    return result.count;
  }

  public async syncServices(promotionId: string, serviceIds: string[]): Promise<void> {
    await this.prisma.promotionService.deleteMany({ where: { promotionId } });
    if (serviceIds.length > 0) {
      await this.prisma.promotionService.createMany({
        data: serviceIds.map((serviceId) => ({ promotionId, serviceId })),
      });
    }
  }

  public async recordTrackEvent(promotionId: string, dto: TrackPromotion): Promise<void> {
    await this.prisma.promotionUse.create({
      data: {
        promotionId,
        event: dto.event,
        code: dto.code ?? null,
        source: dto.source ?? null,
      },
    });
  }
}
