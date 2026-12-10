import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { toPostContract } from './posts.mapper';
import { PostsRepository } from './posts.repository';
import { pickDefined } from '../../common';

import type { PaginatedResult } from '../../prisma';
import type { CreatePost, PaginationQuery, Post, UpdatePost } from '@sandravela/contracts';

@Injectable()
export class PostsService {
  public constructor(private readonly postsRepository: PostsRepository) {}

  public async findPublic(query: PaginationQuery): Promise<PaginatedResult<Post>> {
    const result = await this.postsRepository.findPublishedPaginated(query);
    return { items: result.items.map(toPostContract), meta: result.meta };
  }

  public async findBySlug(slug: string): Promise<Post> {
    const found = await this.postsRepository.findPublishedBySlug(slug);
    if (!found) {
      throw new NotFoundException('Post not found');
    }
    return toPostContract(found);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<Post>> {
    const result = await this.postsRepository.findManyPaginated({ query });
    return { items: result.items.map(toPostContract), meta: result.meta };
  }

  public async create(dto: CreatePost): Promise<Post> {
    const created = await this.postsRepository.create({
      title: dto.title,
      slug: dto.slug,
      excerpt: dto.excerpt,
      content: dto.content,
      ...(dto.coverImage !== undefined
        ? { coverImage: dto.coverImage }
        : {}),
      tags: dto.tags,
      status: dto.status,
      seo: dto.seo,
      publishedAt: dto.publishedAt ?? (dto.status === 'published' ? new Date() : null),
    });
    return toPostContract(created);
  }

  public async update(id: string, dto: UpdatePost): Promise<Post> {
    const existing = await this.postsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Post not found');
    }
    const updated = await this.postsRepository.update(id, this.toUpdateInput(dto));
    return toPostContract(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.postsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Post not found');
    }
    await this.postsRepository.softDelete(id);
  }

  private toUpdateInput(dto: UpdatePost): Prisma.PostUpdateInput {
    return pickDefined(dto) as Prisma.PostUpdateInput;
  }
}
