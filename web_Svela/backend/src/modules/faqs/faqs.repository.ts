import { Injectable } from '@nestjs/common';
import { Faq, Prisma } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class FaqsRepository extends BaseRepository<Faq, Prisma.FaqCreateInput, Prisma.FaqUpdateInput> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.faq as unknown as PrismaModelDelegate<
        Faq,
        Prisma.FaqCreateInput,
        Prisma.FaqUpdateInput
      >,
    );
  }

  public async findPublishedOrdered(): Promise<Faq[]> {
    return this.prisma.faq.findMany({
      where: { deletedAt: null, isPublished: true },
      orderBy: { order: 'asc' },
    });
  }
}
