import { Injectable } from '@nestjs/common';
import { Lead, LeadStatus, Prisma } from '@prisma/client';

import { BaseRepository, PaginatedResult, PrismaModelDelegate, PrismaService } from '../../prisma';

import type { PaginationQuery } from '@sandravela/contracts';

@Injectable()
export class LeadsRepository extends BaseRepository<
  Lead,
  Prisma.LeadCreateInput,
  Prisma.LeadUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.lead as unknown as PrismaModelDelegate<
        Lead,
        Prisma.LeadCreateInput,
        Prisma.LeadUpdateInput
      >,
    );
  }

  public async findFilteredPaginated(
    query: PaginationQuery,
    status?: LeadStatus,
  ): Promise<PaginatedResult<Lead>> {
    return this.findManyPaginated({
      query,
      where: status !== undefined ? { status } : {},
      orderBy: { createdAt: 'desc' },
    });
  }

  public async findAllForExport(status?: LeadStatus): Promise<Lead[]> {
    return this.prisma.lead.findMany({
      where: { deletedAt: null, ...(status !== undefined ? { status } : {}) },
      orderBy: { createdAt: 'desc' },
    });
  }
}
