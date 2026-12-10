import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { toServiceContract } from './services.mapper';
import { ServicesRepository } from './services.repository';
import { pickDefined } from '../../common';

import type { PaginatedResult } from '../../prisma';
import type { CreateService, PaginationQuery, Service, UpdateService } from '@sandravela/contracts';

@Injectable()
export class ServicesService {
  public constructor(private readonly servicesRepository: ServicesRepository) {}

  public async findPublic(): Promise<Service[]> {
    const items = await this.servicesRepository.findActiveOrdered();
    return items.map(toServiceContract);
  }

  public async findBySlug(slug: string): Promise<Service> {
    const found = await this.servicesRepository.findBySlug(slug);
    if (!found) {
      throw new NotFoundException('Service not found');
    }
    return toServiceContract(found);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<Service>> {
    const result = await this.servicesRepository.findManyPaginated({
      query,
      orderBy: { order: 'asc' },
    });
    return { items: result.items.map(toServiceContract), meta: result.meta };
  }

  public async create(dto: CreateService): Promise<Service> {
    const created = await this.servicesRepository.create({
      title: dto.title,
      slug: dto.slug,
      summary: dto.summary,
      description: dto.description,
      durationMinutes: dto.durationMinutes,
      priceAmount: dto.price.amount,
      priceCurrency: dto.price.currency,
      modality: dto.modality,
      ...(dto.image !== undefined ? { image: dto.image } : {}),
      seo: dto.seo,
      isActive: dto.isActive,
      order: dto.order,
    });
    return toServiceContract(created);
  }

  public async update(id: string, dto: UpdateService): Promise<Service> {
    const existing = await this.servicesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Service not found');
    }
    const updated = await this.servicesRepository.update(id, this.toUpdateInput(dto));
    return toServiceContract(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.servicesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Service not found');
    }
    await this.servicesRepository.softDelete(id);
  }

  private toUpdateInput(dto: UpdateService): Prisma.ServiceUpdateInput {
    const { price, ...rest } = dto;
    return {
      ...pickDefined(rest),
      ...(price !== undefined ? { priceAmount: price.amount } : {}),
    } as Prisma.ServiceUpdateInput;
  }
}
