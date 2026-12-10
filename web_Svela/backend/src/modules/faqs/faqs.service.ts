import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { toFaqContract } from './faqs.mapper';
import { FaqsRepository } from './faqs.repository';

import type { PaginatedResult } from '../../prisma';
import type { CreateFaq, Faq, PaginationQuery, UpdateFaq } from '@sandravela/contracts';

@Injectable()
export class FaqsService {
  public constructor(private readonly faqsRepository: FaqsRepository) {}

  public async findPublic(): Promise<Faq[]> {
    const items = await this.faqsRepository.findPublishedOrdered();
    return items.map(toFaqContract);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<Faq>> {
    const result = await this.faqsRepository.findManyPaginated({
      query,
      orderBy: { order: 'asc' },
    });
    return { items: result.items.map(toFaqContract), meta: result.meta };
  }

  public async create(dto: CreateFaq): Promise<Faq> {
    const created = await this.faqsRepository.create({
      question: dto.question,
      answer: dto.answer,
      category: dto.category ?? null,
      order: dto.order,
      isPublished: dto.isPublished,
    });
    return toFaqContract(created);
  }

  public async update(id: string, dto: UpdateFaq): Promise<Faq> {
    const existing = await this.faqsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('FAQ not found');
    }
    const updated = await this.faqsRepository.update(id, this.toUpdateInput(dto));
    return toFaqContract(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.faqsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('FAQ not found');
    }
    await this.faqsRepository.softDelete(id);
  }

  private toUpdateInput(dto: UpdateFaq): Prisma.FaqUpdateInput {
    return {
      ...(dto.question !== undefined ? { question: dto.question } : {}),
      ...(dto.answer !== undefined ? { answer: dto.answer } : {}),
      ...(dto.category !== undefined ? { category: dto.category } : {}),
      ...(dto.order !== undefined ? { order: dto.order } : {}),
      ...(dto.isPublished !== undefined ? { isPublished: dto.isPublished } : {}),
    };
  }
}
