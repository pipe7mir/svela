import { Injectable } from '@nestjs/common';
import { Prisma, Service } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class ServicesRepository extends BaseRepository<
  Service,
  Prisma.ServiceCreateInput,
  Prisma.ServiceUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.service as unknown as PrismaModelDelegate<
        Service,
        Prisma.ServiceCreateInput,
        Prisma.ServiceUpdateInput
      >,
    );
  }

  public async findActiveOrdered(): Promise<Service[]> {
    return this.prisma.service.findMany({
      where: { deletedAt: null, isActive: true },
      orderBy: { order: 'asc' },
    });
  }

  public async findBySlug(slug: string): Promise<Service | null> {
    return this.prisma.service.findFirst({
      where: { slug, deletedAt: null, isActive: true },
    });
  }
}
