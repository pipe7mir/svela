import { LeadStatus, PrismaClient } from '@prisma/client';

export async function seedLeads(prisma: PrismaClient): Promise<void> {
  if ((await prisma.lead.count()) > 0) {
    return;
  }
  const now = new Date();
  const leads = [1, 2, 3, 4, 5].map((index) => ({
    name: `Persona Prueba ${String(index)}`,
    contact: `persona${String(index)}@ejemplo.test`,
    message: `Mensaje de prueba número ${String(index)} para validar el panel.`,
    source: index % 2 === 0 ? 'agenda' : 'contacto',
    status: index === 1 ? LeadStatus.contacted : LeadStatus.new,
    dataConsent: true,
    consentAt: now,
  }));
  await prisma.lead.createMany({ data: leads });
}
