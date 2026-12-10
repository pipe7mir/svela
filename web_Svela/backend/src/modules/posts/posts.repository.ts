import { Injectable } from '@nestjs/common';
import { Post, PostStatus, Prisma } from '@prisma/client';

import { BaseRepository, PaginatedResult, PrismaModelDelegate, PrismaService } from '../../prisma';

import type { PaginationQuery } from '@sandravela/contracts';

@Injectable()
export class PostsRepository extends BaseRepository<
  Post,
  Prisma.PostCreateInput,
  Prisma.PostUpdateInput
> {
  public constructor(private readonly prisma: PrismaService) {
    super(
      prisma.post as unknown as PrismaModelDelegate<
        Post,
        Prisma.PostCreateInput,
        Prisma.PostUpdateInput
      >,
    );
  }

  public async findPublishedPaginated(query: PaginationQuery): Promise<PaginatedResult<Post>> {
    return this.findManyPaginated({
      query,
      where: { status: PostStatus.published },
      orderBy: { publishedAt: 'desc' },
    });
  }

  public async findPublishedBySlug(slug: string): Promise<Post | null> {
    return this.prisma.post.findFirst({
      where: { slug, deletedAt: null, status: PostStatus.published },
    });
  }
}
