import { Injectable } from '@nestjs/common';
import { HomeContent, Prisma } from '@prisma/client';

import { PrismaService } from '../../prisma';

const SINGLETON_ID = 'singleton';

@Injectable()
export class HomeRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async getSingleton(): Promise<HomeContent | null> {
    return this.prisma.homeContent.findFirst({
      where: { id: SINGLETON_ID, deletedAt: null },
    });
  }

  public async updateSingleton(data: Prisma.HomeContentUpdateInput): Promise<HomeContent> {
    return this.prisma.homeContent.update({
      where: { id: SINGLETON_ID },
      data,
    });
  }
}
