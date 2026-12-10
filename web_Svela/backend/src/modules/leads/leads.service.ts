import { Injectable, NotFoundException } from '@nestjs/common';

import { leadsToCsv, toLeadContract } from './leads.mapper';
import { LeadsRepository } from './leads.repository';

import type { PaginatedResult } from '../../prisma';
import type { CreateLead, Lead, LeadStatus, PaginationQuery, UpdateLead } from '@sandravela/contracts';

@Injectable()
export class LeadsService {
  public constructor(private readonly leadsRepository: LeadsRepository) {}

  public async create(dto: CreateLead): Promise<Lead> {
    const created = await this.leadsRepository.create({
      name: dto.name,
      contact: dto.contact,
      message: dto.message,
      ...(dto.serviceId !== undefined ? { service: { connect: { id: dto.serviceId } } } : {}),
      source: dto.source ?? null,
      dataConsent: dto.dataConsent,
      consentAt: new Date(),
    });
    return toLeadContract(created);
  }

  public async findAll(query: PaginationQuery, status?: LeadStatus): Promise<PaginatedResult<Lead>> {
    const result = await this.leadsRepository.findFilteredPaginated(query, status);
    return { items: result.items.map(toLeadContract), meta: result.meta };
  }

  public async updateStatus(id: string, dto: UpdateLead): Promise<Lead> {
    const existing = await this.leadsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Lead not found');
    }
    const updated = await this.leadsRepository.update(id, { status: dto.status });
    return toLeadContract(updated);
  }

  public async exportCsv(status?: LeadStatus): Promise<string> {
    const leads = await this.leadsRepository.findAllForExport(status);
    return leadsToCsv(leads.map(toLeadContract));
  }
}
