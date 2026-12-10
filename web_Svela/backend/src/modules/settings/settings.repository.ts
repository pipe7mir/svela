import { Injectable } from '@nestjs/common';
import { Prisma, Settings } from '@prisma/client';

import { PrismaService } from '../../prisma';

const SINGLETON_ID = 'singleton';

@Injectable()
export class SettingsRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async getSingleton(): Promise<Settings | null> {
    return this.prisma.settings.findFirst({
      where: { id: SINGLETON_ID, deletedAt: null },
    });
  }

  public async upsertSingleton(data: Prisma.SettingsUpdateInput): Promise<Settings> {
    return this.prisma.settings.update({
      where: { id: SINGLETON_ID },
      data,
    });
  }
}
