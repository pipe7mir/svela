import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { CreatePostDto, UpdatePostDto } from './dto/post.dto';
import { PostsService } from './posts.service';

import type { PaginatedResult } from '../../prisma';
import type { Post as PostContract } from '@sandravela/contracts';

@ApiTags('Admin - Posts')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('posts')
@Controller('admin/posts')
export class PostsAdminController {
  public constructor(private readonly postsService: PostsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar artículos paginados' })
  public async findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedResult<PostContract>> {
    return this.postsService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Crear artículo' })
  public async create(@Body() dto: CreatePostDto): Promise<PostContract> {
    return this.postsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar artículo' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
  ): Promise<PostContract> {
    return this.postsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente un artículo' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.postsService.remove(id);
  }
}
