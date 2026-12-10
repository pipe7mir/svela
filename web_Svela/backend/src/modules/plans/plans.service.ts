import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { toPlanContract } from './plans.mapper';
import { PlansRepository } from './plans.repository';
import { pickDefined } from '../../common';

import type { PaginatedResult } from '../../prisma';
import type { CreatePlan, PaginationQuery, Plan, UpdatePlan } from '@sandravela/contracts';

@Injectable()
export class PlansService {
  public constructor(private readonly plansRepository: PlansRepository) {}

  public async findPublic(): Promise<Plan[]> {
    const items = await this.plansRepository.findActiveOrdered();
    return items.map(toPlanContract);
  }

  public async findAll(query: PaginationQuery): Promise<PaginatedResult<Plan>> {
    const result = await this.plansRepository.findManyPaginated({
      query,
      orderBy: { order: 'asc' },
    });
    return { items: result.items.map(toPlanContract), meta: result.meta };
  }

  public async create(dto: CreatePlan): Promise<Plan> {
    const created = await this.plansRepository.create({
      name: dto.name,
      slug: dto.slug,
      description: dto.description,
      sessionsCount: dto.sessionsCount,
      priceAmount: dto.price.amount,
      priceCurrency: dto.price.currency,
      features: dto.features,
      serviceIds: dto.serviceIds,
      isFeatured: dto.isFeatured,
      isActive: dto.isActive,
      order: dto.order,
    });
    return toPlanContract(created);
  }

  public async update(id: string, dto: UpdatePlan): Promise<Plan> {
    const existing = await this.plansRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Plan not found');
    }
    const updated = await this.plansRepository.update(id, this.toUpdateInput(dto));
    return toPlanContract(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.plansRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Plan not found');
    }
    await this.plansRepository.softDelete(id);
  }

  private toUpdateInput(dto: UpdatePlan): Prisma.PlanUpdateInput {
    const { price, ...rest } = dto;
    return {
      ...pickDefined(rest),
      ...(price !== undefined ? { priceAmount: price.amount } : {}),
    } as Prisma.PlanUpdateInput;
  }
}
