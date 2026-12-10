import { Injectable } from '@nestjs/common';
import { Media, Prisma } from '@prisma/client';

import { BaseRepository, PrismaModelDelegate, PrismaService } from '../../prisma';

@Injectable()
export class MediaRepository extends BaseRepository<
  Media,
  Prisma.MediaCreateInput,
  Prisma.MediaUpdateInput
> {
  public constructor(prisma: PrismaService) {
    super(
      prisma.media as unknown as PrismaModelDelegate<
        Media,
        Prisma.MediaCreateInput,
        Prisma.MediaUpdateInput
      >,
    );
  }
}
