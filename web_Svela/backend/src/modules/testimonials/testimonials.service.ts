import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { toTestimonialContract } from './testimonials.mapper';
import { TestimonialsRepository } from './testimonials.repository';

import type { PaginatedResult } from '../../prisma';
import type {
  CreateTestimonial,
  PaginationQuery,
  Testimonial,
  UpdateTestimonial,
} from '@sandravela/contracts';

@Injectable()
export class TestimonialsService {
  public constructor(private readonly testimonialsRepository: TestimonialsRepository) {}

  public async findPublic(): Promise<Testimonial[]> {
    const items = await this.testimonialsRepository.findPublished();
    return items.map(toTestimonialContract);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<Testimonial>> {
    const result = await this.testimonialsRepository.findManyPaginated({ query });
    return { items: result.items.map(toTestimonialContract), meta: result.meta };
  }

  public async create(dto: CreateTestimonial): Promise<Testimonial> {
    const created = await this.testimonialsRepository.create({
      authorName: dto.authorName,
      authorRole: dto.authorRole ?? null,
      content: dto.content,
      rating: dto.rating,
      ...(dto.serviceId !== undefined ? { service: { connect: { id: dto.serviceId } } } : {}),
      consentGiven: dto.consentGiven,
      consentDate: new Date(),
      isPublished: dto.isPublished,
    });
    return toTestimonialContract(created);
  }

  public async update(id: string, dto: UpdateTestimonial): Promise<Testimonial> {
    const existing = await this.testimonialsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Testimonial not found');
    }
    const updated = await this.testimonialsRepository.update(id, this.toUpdateInput(dto));
    return toTestimonialContract(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.testimonialsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Testimonial not found');
    }
    await this.testimonialsRepository.softDelete(id);
  }

  private toUpdateInput(dto: UpdateTestimonial): Prisma.TestimonialUpdateInput {
    return {
      ...(dto.authorName !== undefined ? { authorName: dto.authorName } : {}),
      ...(dto.authorRole !== undefined ? { authorRole: dto.authorRole } : {}),
      ...(dto.content !== undefined ? { content: dto.content } : {}),
      ...(dto.rating !== undefined ? { rating: dto.rating } : {}),
      ...(dto.isPublished !== undefined ? { isPublished: dto.isPublished } : {}),
    };
  }
}
