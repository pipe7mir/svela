import { Injectable } from '@nestjs/common';
import { PromotionEventType } from '@prisma/client';

import { PrismaService } from '../../prisma';

import type { BreakdownItem, DashboardStats, VisitDevice } from '@sandravela/contracts';

@Injectable()
export class DashboardRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async recordVisit(params: {
    path: string;
    device: VisitDevice;
    country: string;
  }): Promise<void> {
    await this.prisma.pageVisit.create({ data: params });
  }

  public async getStats(monthStart: Date): Promise<DashboardStats> {
    const [visitStats, promotionViews, promotionClicks, leadsThisMonth, topGrouped] =
      await Promise.all([
        this.getVisitBreakdowns(),
        this.prisma.promotionUse.count({ where: { event: PromotionEventType.view, deletedAt: null } }),
        this.prisma.promotionUse.count({ where: { event: PromotionEventType.click, deletedAt: null } }),
        this.prisma.lead.count({ where: { createdAt: { gte: monthStart }, deletedAt: null } }),
        this.prisma.promotionUse.groupBy({
          by: ['promotionId'],
          where: { deletedAt: null },
          _count: { promotionId: true },
          orderBy: { _count: { promotionId: 'desc' } },
          take: 1,
        }),
      ]);

    const topPromotion = await this.resolveTopPromotion(topGrouped[0]);
    return { ...visitStats, promotionViews, promotionClicks, leadsThisMonth, topPromotion };
  }

  private async getVisitBreakdowns(): Promise<{
    totalVisits: number;
    visitsByDevice: BreakdownItem[];
    visitsByCountry: BreakdownItem[];
  }> {
    const [totalVisits, byDevice, byCountry] = await Promise.all([
      this.prisma.pageVisit.count({ where: { deletedAt: null } }),
      this.prisma.pageVisit.groupBy({
        by: ['device'],
        where: { deletedAt: null },
        _count: { device: true },
        orderBy: { _count: { device: 'desc' } },
      }),
      this.prisma.pageVisit.groupBy({
        by: ['country'],
        where: { deletedAt: null },
        _count: { country: true },
        orderBy: { _count: { country: 'desc' } },
        take: 6,
      }),
    ]);

    return {
      totalVisits,
      visitsByDevice: byDevice.map((item) => ({ label: item.device, count: item._count.device })),
      visitsByCountry: byCountry.map((item) => ({ label: item.country, count: item._count.country })),
    };
  }

  private async resolveTopPromotion(
    entry?: { promotionId: string; _count: { promotionId: number } },
  ): Promise<DashboardStats['topPromotion']> {
    if (!entry) {
      return null;
    }
    const promo = await this.prisma.promotion.findFirst({
      where: { id: entry.promotionId, deletedAt: null },
      select: { id: true, title: true },
    });
    return promo ? { id: promo.id, title: promo.title, usesCount: entry._count.promotionId } : null;
  }
}
