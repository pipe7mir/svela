import type { Lead as PrismaLead } from '@prisma/client';
import type { Lead } from '@sandravela/contracts';

export function toLeadContract(entity: PrismaLead): Lead {
  return {
    id: entity.id,
    name: entity.name,
    contact: entity.contact,
    message: entity.message,
    ...(entity.serviceId !== null ? { serviceId: entity.serviceId } : {}),
    ...(entity.source !== null ? { source: entity.source } : {}),
    status: entity.status,
    dataConsent: true,
    consentAt: entity.consentAt,
    createdAt: entity.createdAt,
  };
}

function escapeCsvCell(value: string): string {
  const escaped = value.replaceAll('"', '""');
  return `"${escaped}"`;
}

export function leadsToCsv(leads: Lead[]): string {
  const header = ['id', 'name', 'contact', 'message', 'status', 'source', 'consentAt', 'createdAt'];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.name,
      lead.contact,
      lead.message,
      lead.status,
      lead.source ?? '',
      lead.consentAt.toISOString(),
      lead.createdAt.toISOString(),
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header.join(','), ...rows].join('\n');
}
