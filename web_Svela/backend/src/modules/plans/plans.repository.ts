import { Injectable } from '@nestjs/common';
import { Plan, Prisma } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class PlansRepository extends BaseRepository<
  Plan,
  Prisma.PlanCreateInput,
  Prisma.PlanUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.plan as unknown as PrismaModelDelegate<
        Plan,
        Prisma.PlanCreateInput,
        Prisma.PlanUpdateInput
      >,
    );
  }

  public async findActiveOrdered(): Promise<Plan[]> {
    return this.prisma.plan.findMany({
      where: { deletedAt: null, isActive: true },
      orderBy: { order: 'asc' },
    });
  }
}
