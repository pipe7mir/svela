import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PostsService } from './posts.service';
import { PaginationQueryDto, Public, PublicCache } from '../../common';

import type { PaginatedResult } from '../../prisma';
import type { Post } from '@sandravela/contracts';

@ApiTags('Public - Posts')
@Public()
@PublicCache()
@Controller('public/posts')
export class PostsController {
  public constructor(private readonly postsService: PostsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar artículos publicados (paginado)' })
  public async findAll(@Query() query: PaginationQueryDto): Promise<PaginatedResult<Post>> {
    return this.postsService.findPublic(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Obtener artículo publicado por slug' })
  public async findBySlug(@Param('slug') slug: string): Promise<Post> {
    return this.postsService.findBySlug(slug);
  }
}
